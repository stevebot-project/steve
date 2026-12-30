import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchExecutor } from "#utils/logs";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, EmbedBuilder, Events, Guild, Invite } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.InviteDelete, channel: LogChannel.Serverlog })
export default class extends LogListener<Events.InviteDelete> {
	protected async buildEmbeds(t: SteveT, invite: Invite) {
		const executor = await fetchExecutor(invite.guild as Guild, AuditLogEvent.InviteDelete);

		const channel = invite.channel?.name ?? t(LanguageKeys.Logs.Invite.UnknownChannel);

		const embed = new EmbedBuilder()
			.setAuthor({ name: executor.name, iconURL: executor.avatar })
			.setColor(GuildLogColors.BLUE)
			.setFooter({ text: t(LanguageKeys.Logs.Invite.EmbedFooter, { code: invite.code }) })
			.setTitle(t(LanguageKeys.Logs.Invite.Delete.Embed.Title, { channel }))
			.setTimestamp();

		return [embed];
	}
}
