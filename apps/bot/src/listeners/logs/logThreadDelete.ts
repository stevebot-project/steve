import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchExecutor, parseChannelType } from "#utils/logs";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, EmbedBuilder, Events, ThreadChannel } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.ThreadDelete, channel: LogChannel.Serverlog })
export default class extends LogListener<Events.ThreadDelete> {
	protected async buildEmbeds(t: SteveT, thread: ThreadChannel) {
		const executor = await fetchExecutor(thread.guild, AuditLogEvent.ThreadDelete);

		const type = parseChannelType(thread.type, t);

		const title = thread.parent
			? t(LanguageKeys.Logs.Channel.Delete.Embed.Title.HasParent, {
					name: thread.name,
					parentName: thread.parent.name,
					type,
				})
			: t(LanguageKeys.Logs.Channel.Delete.Embed.Title.NoParent, { name: thread.name, type });

		const embed = new EmbedBuilder()
			.setAuthor({ name: executor.name, iconURL: executor.avatar })
			.setColor(GuildLogColors.PURPLE)
			.setFooter({ text: t(LanguageKeys.Logs.Channel.EmbedFooter, { id: thread.id }) })
			.setTimestamp()
			.setTitle(title);

		return [embed];
	}
}
