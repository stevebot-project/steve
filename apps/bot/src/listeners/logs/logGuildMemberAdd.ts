import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchExecutor } from "#utils/logs";
import { friendlyDuration } from "#utils/time";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, EmbedBuilder, Events, GuildMember } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: "guildMemberAdd", channel: LogChannel.Memberlog })
export default class extends LogListener<Events.GuildMemberAdd> {
	protected async buildEmbeds(t: SteveT, member: GuildMember) {
		const accountCreatedTime = friendlyDuration(Date.now() - member.user.createdTimestamp, 1);

		const fieldName = member.user.bot
			? t(LanguageKeys.Logs.GuildMember.Add.Embed.Field.BotName, {
					executor: (await fetchExecutor(member.guild, AuditLogEvent.BotAdd)).name,
				})
			: t(LanguageKeys.Logs.GuildMember.Add.Embed.Field.MemberName);

		const embed = new EmbedBuilder()
			.addFields({
				name: fieldName,
				value: t(LanguageKeys.Logs.GuildMember.Add.Embed.Field.Value, { duration: accountCreatedTime }),
			})
			.setAuthor({ name: member.user.username, iconURL: member.user.displayAvatarURL() })
			.setColor(GuildLogColors.TURQUOISE)
			.setFooter({ text: t(LanguageKeys.Logs.GuildMember.EmbedFooter, { id: member.id }) })
			.setTimestamp();

		return [embed];
	}
}
