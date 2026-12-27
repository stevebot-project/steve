import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchExecutor, parseChannelType } from "#utils/logs";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, DMChannel, EmbedBuilder, Events, NonThreadGuildBasedChannel } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.ChannelDelete, channel: LogChannel.Serverlog })
export default class extends LogListener<Events.ChannelDelete> {
	protected async buildEmbeds(t: SteveT, channel: DMChannel | NonThreadGuildBasedChannel) {
		if (channel.isDMBased()) return [];

		const executor = await fetchExecutor(channel.guild, AuditLogEvent.ChannelDelete);

		const type = parseChannelType(channel.type, t);

		const title = channel.parent
			? t(LanguageKeys.Logs.Channel.Delete.Embed.Title.HasParent, {
					name: channel.name,
					parentName: channel.parent.name,
					type,
				})
			: t(LanguageKeys.Logs.Channel.Delete.Embed.Title.NoParent, { name: channel.name, type });

		const embed = new EmbedBuilder()
			.setAuthor({ name: executor.name, iconURL: executor.avatar })
			.setColor(GuildLogColors.PURPLE)
			.setFooter({ text: t(LanguageKeys.Logs.Channel.EmbedFooter, { id: channel.id }) })
			.setTimestamp()
			.setTitle(title);

		return [embed];
	}
}
