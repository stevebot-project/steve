// lib/structures/listeners/LogListener.ts
import { LogChannel, LogEvent } from "#lib/types/Enums";
import { SteveT, useT } from "#utils/language";
import { Listener, ListenerOptions } from "@sapphire/framework";
import { fetchT } from "@sapphire/plugin-i18next";
import type { Guild as GuildSettings } from "@steve/database";
import { ClientEvents, EmbedBuilder, Guild, TextChannel } from "discord.js";

export interface LogListenerOptions extends ListenerOptions {
	channel: LogChannel;
}

interface LogTarget {
	guild?: unknown;
}

export abstract class LogListener<E extends keyof ClientEvents> extends Listener<E, LogListenerOptions> {
	public override async run(...args: ClientEvents[E]) {
		const guild = (args as LogTarget[]).map((arg) => arg.guild).find((g) => g instanceof Guild);
		if (!guild) return;

		const settings = await this.container.settings.guilds.getGuild(guild.id);
		if (!settings || !this.isLogEnabled(settings)) return;

		const channel = this.getLogChannel(guild, settings);
		if (!channel) return;

		const t = useT(await fetchT(guild));
		const embeds = await this.buildEmbeds(t, ...args);

		if (embeds.length) await channel.send({ embeds });
	}

	protected abstract buildEmbeds(t: SteveT, ...args: ClientEvents[E]): Promise<EmbedBuilder[]>;

	private getLogChannel(guild: Guild, settings: GuildSettings) {
		const channelId = settings[this.options.channel];
		const channel = channelId ? guild.channels.cache.get(channelId) : null;

		return channel instanceof TextChannel ? channel : null;
	}

	private isLogEnabled(settings: GuildSettings) {
		const event = String(this.event);
		const settingKey = `logEvent${event[0].toUpperCase()}${event.slice(1)}` as LogEvent;

		return settings[settingKey];
	}
}
