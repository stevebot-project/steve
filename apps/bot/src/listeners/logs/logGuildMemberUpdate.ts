import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchMostRecentAuditLog, getExecutorFromEntry } from "#utils/logs";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, EmbedBuilder, Events, Guild, GuildMember, PartialGuildMember } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.GuildMemberUpdate, channel: LogChannel.Memberlog })
export default class extends LogListener<Events.GuildMemberUpdate> {
	protected async buildEmbeds(t: SteveT, oldMember: GuildMember | PartialGuildMember, newMember: GuildMember) {
		const embeds: EmbedBuilder[] = [];

		if (oldMember.displayName !== newMember.displayName) {
			embeds.push(this.logDisplayNameChange(newMember, t));
		}

		if (!newMember.roles.cache.equals(oldMember.roles.cache)) {
			const changeEmbeds = await this.logRoleChanges(newMember, t);
			embeds.push(...changeEmbeds);
		}

		return embeds;
	}

	private async getRoleChangeInfo(guild: Guild): Promise<RoleChangeInfo[]> {
		const changes: RoleChangeInfo[] = [];

		const entry = await fetchMostRecentAuditLog(guild, AuditLogEvent.MemberRoleUpdate);
		const executor = await getExecutorFromEntry(entry);

		for (const change of entry.changes) {
			if (change.key !== "$add" && change.key !== "$remove") continue;
			if (!change.new) continue;

			for (const roleData of change.new) {
				changes.push({
					executor: executor.name,
					roleName: roleData.name,
					type: change.key,
				});
			}
		}

		return changes;
	}

	private logDisplayNameChange(newMember: GuildMember, t: SteveT) {
		const embed = new EmbedBuilder()
			.addFields({
				name: t(LanguageKeys.Logs.GuildMember.Update.DisplayName.Embed.Field.Name),
				value: newMember.displayName,
			})
			.setAuthor({ name: newMember.user.username, iconURL: newMember.displayAvatarURL() })
			.setColor(GuildLogColors.TURQUOISE)
			.setFooter({ text: t(LanguageKeys.Logs.GuildMember.EmbedFooter, { id: newMember.id }) })
			.setTimestamp();

		return embed;
	}

	private async logRoleChanges(member: GuildMember, t: SteveT) {
		const embeds: EmbedBuilder[] = [];
		const changes = await this.getRoleChangeInfo(member.guild);

		for (const change of changes) {
			const embed = new EmbedBuilder()
				.setAuthor({ name: member.user.username, iconURL: member.displayAvatarURL() })
				.setColor(GuildLogColors.TURQUOISE)
				.setFooter({ text: t(LanguageKeys.Logs.GuildMember.EmbedFooter, { id: member.id }) })
				.setTimestamp()
				.setTitle(
					change.type === "$add"
						? t(LanguageKeys.Logs.GuildMember.Update.RoleChange.Embed.TitleAdd, {
								role: change.roleName,
								executor: change.executor,
							})
						: t(LanguageKeys.Logs.GuildMember.Update.RoleChange.Embed.TitleRemove, {
								role: change.roleName,
								executor: change.executor,
							}),
				);

			embeds.push(embed);
		}

		return embeds;
	}
}

interface RoleChangeInfo {
	executor: string;
	roleName: string;
	type: "$add" | "$remove";
}
