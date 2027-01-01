import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchExecutor } from "#utils/logs";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, EmbedBuilder, Events, Role } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.GuildRoleUpdate, channel: LogChannel.Serverlog })
export default class extends LogListener<Events.GuildRoleUpdate> {
	protected async buildEmbeds(t: SteveT, oldRole: Role, newRole: Role) {
		if (oldRole.name === newRole.name) return [];

		const executor = await fetchExecutor(newRole.guild, AuditLogEvent.RoleUpdate);

		const title = t(LanguageKeys.Logs.Role.Update.NameChange.Embed.Title, {
			oldName: oldRole.name,
			newName: newRole.name,
		});

		const embed = new EmbedBuilder()
			.setAuthor({ name: executor.name, iconURL: executor.avatar })
			.setColor(GuildLogColors.YELLOW)
			.setFooter({ text: t(LanguageKeys.Logs.Role.EmbedFooter, { id: newRole.id }) })
			.setTimestamp()
			.setTitle(title);

		return [embed];
	}
}
