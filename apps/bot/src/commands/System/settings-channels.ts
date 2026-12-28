import { LanguageKeys } from "#lib/i18n/index";
import { GuildSlashCommandInteraction, SteveCommand, SteveCommandOptions } from "#lib/structures/commands/SteveCommand";
import { SteveT } from "#utils/language";
import { ApplyOptions, RegisterChatInputCommand } from "@sapphire/decorators";
import {
	ChannelSelectMenuBuilder,
	ChannelType,
	InteractionContextType,
	LabelBuilder,
	ModalBuilder,
	PermissionFlagsBits,
} from "discord.js";

@ApplyOptions<SteveCommandOptions>({
	description: "Set your server's memberlog, reminder channel, and serverlog.",
	guildOnly: true,
})
@RegisterChatInputCommand((builder, command) =>
	builder
		.setName(command.name)
		.setDescription(command.description)
		.setContexts(InteractionContextType.Guild)
		.setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
)
export default class extends SteveCommand {
	protected override async slashRun(interaction: GuildSlashCommandInteraction, t: SteveT) {
		const [currentMemberlogId, currentReminderChannelId, currentServerlogId] =
			await this.container.settings.guilds.getChannelSettings(interaction.guildId);

		const modal = this.buildModal(interaction, currentMemberlogId, currentReminderChannelId, currentServerlogId, t);

		return interaction.showModal(modal);
	}

	private buildModal(
		interaction: GuildSlashCommandInteraction,
		currentMemberlogId: string | null,
		currentReminderChannelId: string | null,
		currentServerlogId: string | null,
		t: SteveT,
	) {
		const channelSelectMenus = this.buildChannelSelectLabels(
			interaction,
			currentMemberlogId,
			currentReminderChannelId,
			currentServerlogId,
			t,
		);

		const modal = new ModalBuilder()
			.addLabelComponents(...channelSelectMenus)
			.setTitle(t(LanguageKeys.Commands.System.SettingsChannelsModalTitle, { guild: interaction.guild.name }));

		// We want to put the current channel IDs (or empty strings if they're null) in
		// the modal's custom id so we don't need to call the db again in the handler
		modal.setCustomId(
			["channelSettingsModal", currentMemberlogId, currentReminderChannelId, currentServerlogId]
				.map((i) => i ?? "")
				.join(":"),
		);

		return modal;
	}

	private buildChannelSelectLabels(
		interaction: GuildSlashCommandInteraction,
		currentMemberlogId: string | null,
		currentReminderChannelId: string | null,
		currentServerlogId: string | null,
		t: SteveT,
	) {
		const memberlogSelectMenu = new ChannelSelectMenuBuilder()
			.setCustomId(`memberlogSelectMenu:${interaction.guildId}`)
			.addChannelTypes(ChannelType.GuildText)
			.setRequired(false);

		const reminderChannelSelectMenu = new ChannelSelectMenuBuilder()
			.setCustomId(`reminderChannelSelectMenu:${interaction.guildId}`)
			.addChannelTypes(ChannelType.GuildText)
			.setRequired(false);

		const serverlogSelectMenu = new ChannelSelectMenuBuilder()
			.setCustomId(`serverlogSelectMenu:${interaction.guildId}`)
			.addChannelTypes(ChannelType.GuildText)
			.setRequired(false);

		if (currentMemberlogId && interaction.guild.channels.cache.has(currentMemberlogId))
			memberlogSelectMenu.addDefaultChannels(currentMemberlogId);

		if (currentReminderChannelId && interaction.guild.channels.cache.has(currentReminderChannelId))
			reminderChannelSelectMenu.addDefaultChannels(currentReminderChannelId);

		if (currentServerlogId && interaction.guild.channels.cache.has(currentServerlogId))
			serverlogSelectMenu.addDefaultChannels(currentServerlogId);

		const memberlogLabel = new LabelBuilder()
			.setLabel(t(LanguageKeys.Commands.System.SettingsChannelsMemberlogLabel))
			.setChannelSelectMenuComponent(memberlogSelectMenu);
		const reminderChannelLabel = new LabelBuilder()
			.setLabel(t(LanguageKeys.Commands.System.SettingsChannelsReminderChannelLabel))
			.setChannelSelectMenuComponent(reminderChannelSelectMenu);
		const serverlogLabel = new LabelBuilder()
			.setLabel(t(LanguageKeys.Commands.System.SettingsChannelsServerlogLabel))
			.setChannelSelectMenuComponent(serverlogSelectMenu);

		return [memberlogLabel, reminderChannelLabel, serverlogLabel];
	}
}
