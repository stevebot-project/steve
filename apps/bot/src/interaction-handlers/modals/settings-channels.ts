import { LanguageKeys } from "#lib/i18n/index";
import { SteveT, useT } from "#utils/language";
import { randomDftba } from "#utils/util";
import { ApplyOptions } from "@sapphire/decorators";
import {
	InteractionHandler,
	InteractionHandlerOptions,
	InteractionHandlerParseResult,
	InteractionHandlerTypes,
} from "@sapphire/framework";
import { fetchT } from "@sapphire/plugin-i18next";
import { channelMention, EmbedBuilder, ModalSubmitInteraction } from "discord.js";

@ApplyOptions<InteractionHandlerOptions>({ interactionHandlerType: InteractionHandlerTypes.ModalSubmit })
export default class extends InteractionHandler {
	public parse(interaction: ModalSubmitInteraction) {
		const [prefix, currentMemberlogId, currentReminderChannelId, currentServerlogId] = interaction.customId.split(":");

		return prefix === "channelSettingsModal"
			? this.some({ currentMemberlogId, currentReminderChannelId, currentServerlogId })
			: this.none();
	}

	public async run(
		interaction: ModalSubmitInteraction<"cached">,
		{ currentMemberlogId, currentReminderChannelId, currentServerlogId }: InteractionHandlerParseResult<this>,
	) {
		const getChannelId = (menuName: string) =>
			interaction.fields.getSelectedChannels(`${menuName}:${interaction.guildId}`)?.first()?.id ?? null;

		const memberlogId = getChannelId("memberlogSelectMenu");
		const reminderChannelId = getChannelId("reminderChannelSelectMenu");
		const serverlogId = getChannelId("serverlogSelectMenu");

		if (memberlogId !== currentMemberlogId)
			await this.container.settings.guilds.setMemberlogChannel(interaction.guildId, memberlogId);

		if (reminderChannelId !== currentReminderChannelId)
			await this.container.settings.guilds.setReminderChannel(interaction.guildId, reminderChannelId);

		if (serverlogId !== currentServerlogId)
			await this.container.settings.guilds.setServerlogChannel(interaction.guildId, serverlogId);

		const t = useT(await fetchT(interaction));
		return interaction.reply({ embeds: [this.buildResponseEmbed(memberlogId, reminderChannelId, serverlogId, t)] });
	}

	private buildResponseEmbed(
		memberlogId: string | null,
		reminderChannelId: string | null,
		serverlogId: string | null,
		t: SteveT,
	) {
		const embed = new EmbedBuilder()
			.addFields([
				{
					name: t(LanguageKeys.Commands.System.SettingsChannelsMemberlogLabel),
					value: memberlogId ? channelMention(memberlogId) : t(LanguageKeys.Commands.System.SettingsChannelsNotSet),
					inline: true,
				},
				{
					name: t(LanguageKeys.Commands.System.SettingsChannelsReminderChannelLabel),
					value: reminderChannelId
						? channelMention(reminderChannelId)
						: t(LanguageKeys.Commands.System.SettingsChannelsNotSet),
					inline: true,
				},
				{
					name: t(LanguageKeys.Commands.System.SettingsChannelsServerlogLabel),
					value: serverlogId ? channelMention(serverlogId) : t(LanguageKeys.Commands.System.SettingsChannelsNotSet),
					inline: true,
				},
			])
			.setColor(0xadcb27)
			.setFooter({ text: randomDftba() })
			.setTimestamp();

		return embed;
	}
}
