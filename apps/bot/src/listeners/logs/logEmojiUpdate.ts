import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchExecutor } from "#utils/logs";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, EmbedBuilder, Events, GuildEmoji } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.GuildEmojiUpdate, channel: LogChannel.Serverlog })
export default class extends LogListener<Events.GuildEmojiUpdate> {
	protected async buildEmbeds(t: SteveT, oldEmoji: GuildEmoji, newEmoji: GuildEmoji) {
		if (oldEmoji.name === newEmoji.name) return [];

		const executor = await fetchExecutor(newEmoji.guild, AuditLogEvent.EmojiUpdate);

		const titleKey = newEmoji.animated
			? LanguageKeys.Logs.Emoji.Update.NameChange.Embed.Title.Animated
			: LanguageKeys.Logs.Emoji.Update.NameChange.Embed.Title.Static;

		const embed = new EmbedBuilder()
			.setAuthor({ name: executor.name, iconURL: executor.avatar })
			.setColor(GuildLogColors.PINK)
			.setFooter({ text: t(LanguageKeys.Logs.Emoji.EmbedFooter, { id: newEmoji.id }) })
			.setTimestamp()
			.setTitle(t(titleKey, { oldName: oldEmoji.name, newName: newEmoji.name }));

		return [embed];
	}
}
