import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchExecutor } from "#utils/logs";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, EmbedBuilder, Events, GuildBan } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.GuildBanRemove, channel: LogChannel.Memberlog })
export default class extends LogListener<Events.GuildBanRemove> {
	protected async buildEmbeds(t: SteveT, ban: GuildBan) {
		const executor = await fetchExecutor(ban.guild, AuditLogEvent.MemberBanRemove);

		const embed = new EmbedBuilder()
			.setAuthor({ name: ban.user.tag, iconURL: ban.user.displayAvatarURL() })
			.setColor(GuildLogColors.RED)
			.setFooter({ text: t(LanguageKeys.Logs.GuildMember.BanRemove.Embed.Footer, { id: ban.user.id }) })
			.setTitle(t(LanguageKeys.Logs.GuildMember.BanRemove.Embed.Title, { executor: executor.name }));

		return [embed];
	}
}
