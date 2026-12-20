import { LanguageKeys } from "#lib/i18n/index";
import { GuildLogColors } from "#lib/types/Enums";
import { useT } from "#utils/i18n";
import { ApplyOptions } from "@sapphire/decorators";
import { Listener, ListenerOptions } from "@sapphire/framework";
import { fetchT } from "@sapphire/plugin-i18next";
import { AuditLogEvent, EmbedBuilder, Events, GuildEmoji } from "discord.js";

@ApplyOptions<ListenerOptions>({ event: Events.GuildEmojiDelete })
export default class extends Listener {
	public async run(emoji: GuildEmoji) {
		const { fetchExecutor, fetchServerlog } = this.container.utilities.logs;

		const serverlog = await fetchServerlog(emoji.guild);
		if (!serverlog) return;

		const t = useT(await fetchT(emoji.guild));

		const executor = await fetchExecutor(emoji.guild, AuditLogEvent.EmojiDelete);

		const embed = new EmbedBuilder()
			.setAuthor({ name: executor.name, iconURL: executor.avatar })
			.setColor(GuildLogColors.PINK)
			.setFooter({ text: t(LanguageKeys.Logs.Emoji.EmbedFooter, { id: emoji.id }) })
			.setTitle(t(LanguageKeys.Logs.Emoji.Delete.Embed.Title, { name: emoji.name }))
			.setTimestamp();

		return serverlog.send({ embeds: [embed] });
	}
}
