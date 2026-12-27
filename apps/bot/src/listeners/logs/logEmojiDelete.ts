import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchExecutor } from "#utils/logs";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, EmbedBuilder, Events, GuildEmoji } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.GuildEmojiDelete, channel: LogChannel.Serverlog })
export default class extends LogListener<Events.GuildEmojiDelete> {
	protected async buildEmbeds(t: SteveT, emoji: GuildEmoji) {
		const executor = await fetchExecutor(emoji.guild, AuditLogEvent.EmojiDelete);

		const embed = new EmbedBuilder()
			.setAuthor({ name: executor.name, iconURL: executor.avatar })
			.setColor(GuildLogColors.PINK)
			.setFooter({ text: t(LanguageKeys.Logs.Emoji.EmbedFooter, { id: emoji.id }) })
			.setTitle(t(LanguageKeys.Logs.Emoji.Delete.Embed.Title, { name: emoji.name }))
			.setTimestamp();

		return [embed];
	}
}
