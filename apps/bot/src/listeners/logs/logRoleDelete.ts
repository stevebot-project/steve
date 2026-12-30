import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchExecutor } from "#utils/logs";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, EmbedBuilder, Events, Role } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.GuildRoleDelete, channel: LogChannel.Serverlog })
export default class extends LogListener<Events.GuildRoleDelete> {
	protected async buildEmbeds(t: SteveT, role: Role) {
		const executor = await fetchExecutor(role.guild, AuditLogEvent.RoleDelete);

		const embed = new EmbedBuilder()
			.setAuthor({ name: executor.name, iconURL: executor.avatar })
			.setColor(GuildLogColors.YELLOW)
			.setFooter({ text: t(LanguageKeys.Logs.Role.EmbedFooter, { id: role.id }) })
			.setTitle(t(LanguageKeys.Logs.Role.Delete.Embed.Title, { name: role.name }))
			.setTimestamp();

		return [embed];
	}
}
