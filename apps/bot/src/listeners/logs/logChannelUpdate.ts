import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchExecutor, parseChannelType } from "#utils/logs";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, DMChannel, EmbedBuilder, Events, NonThreadGuildBasedChannel } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.ChannelUpdate, channel: LogChannel.Serverlog })
export default class extends LogListener<Events.ChannelUpdate> {
	protected async buildEmbeds(
		t: SteveT,
		oldChannel: DMChannel | NonThreadGuildBasedChannel,
		newChannel: DMChannel | NonThreadGuildBasedChannel,
	) {
		if (oldChannel.isDMBased() || newChannel.isDMBased()) return [];
		if (oldChannel.name === newChannel.name) return [];

		const executor = await fetchExecutor(newChannel.guild, AuditLogEvent.ChannelUpdate);

		const title = t(LanguageKeys.Logs.Channel.Update.NameChange.Embed.Title, {
			oldName: oldChannel.name,
			newName: newChannel.name,
			type: parseChannelType(newChannel.type, t),
		});

		const embed = new EmbedBuilder()
			.setAuthor({ name: executor.name, iconURL: executor.avatar })
			.setColor(GuildLogColors.PURPLE)
			.setFooter({ text: t(LanguageKeys.Logs.Channel.EmbedFooter, { id: newChannel.id }) })
			.setTimestamp()
			.setTitle(title);

		return [embed];
	}
}
