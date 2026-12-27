import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { friendlyDuration } from "#utils/time";
import { ApplyOptions } from "@sapphire/decorators";
import { EmbedBuilder, Events, GuildMember } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: "guildMemberRemove", channel: LogChannel.Memberlog })
export default class extends LogListener<Events.GuildMemberRemove> {
	protected async buildEmbeds(t: SteveT, member: GuildMember) {
		const duration = friendlyDuration(Date.now() - member.joinedTimestamp!, 1);

		const roles =
			member.roles.cache.size > 1
				? member.roles.cache
						.filter((r) => r.id !== member.guild.id)
						.map((r) => r.name)
						.join(", ")
				: t(LanguageKeys.Logs.GuildMember.Remove.Embed.RolesField.ValueNone);

		const embed = new EmbedBuilder()
			.addFields(
				{
					name: t(LanguageKeys.Logs.GuildMember.Remove.Embed.DurationField.Name),
					value: t(LanguageKeys.Logs.GuildMember.Remove.Embed.DurationField.Value, { duration }),
					inline: true,
				},
				{
					name: t(LanguageKeys.Logs.GuildMember.Remove.Embed.RolesField.Name),
					value: roles,
					inline: true,
				},
			)
			.setAuthor({ name: member.user.username, iconURL: member.user.displayAvatarURL() })
			.setColor(GuildLogColors.TURQUOISE)
			.setFooter({ text: t(LanguageKeys.Logs.GuildMember.EmbedFooter, { id: member.id }) })
			.setTimestamp();

		return [embed];
	}
}
