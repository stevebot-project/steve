import { LanguageKeys } from "#lib/i18n/index";
import { GuildLogColors } from "#lib/types/Enums";
import { useT } from "#utils/i18n";
import { ApplyOptions } from "@sapphire/decorators";
import { Listener, ListenerOptions } from "@sapphire/framework";
import { fetchT } from "@sapphire/plugin-i18next";
import { AuditLogEvent, EmbedBuilder, Events, ThreadChannel } from "discord.js";

@ApplyOptions<ListenerOptions>({ event: Events.ThreadCreate })
export default class extends Listener {
	public async run(thread: ThreadChannel, newlyCreated: boolean) {
		if (!newlyCreated) return;
		const { fetchExecutor, fetchServerlog, parseChannelType } = this.container.utilities.logs;

		const serverlog = await fetchServerlog(thread.guild);
		if (!serverlog) return;

		const t = useT(await fetchT(thread.guild));

		const executor = await fetchExecutor(thread.guild, AuditLogEvent.ThreadCreate);
		const type = parseChannelType(thread.type, t);
		const title = thread.parent
			? t(LanguageKeys.Logs.Channel.Create.Embed.Title.HasParent, {
					name: thread.name,
					parentName: thread.parent.name,
					type,
				})
			: t(LanguageKeys.Logs.Channel.Create.Embed.Title.NoParent, { name: thread.name, type });

		const embed = new EmbedBuilder()
			.setAuthor({ name: executor.name, iconURL: executor.avatar })
			.setColor(GuildLogColors.PURPLE)
			.setFooter({ text: t(LanguageKeys.Logs.Channel.EmbedFooter, { id: thread.id }) })
			.setTimestamp()
			.setTitle(title);

		return serverlog.send({ embeds: [embed] });
	}
}
