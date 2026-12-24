import { GuildSlashCommandInteraction, SteveCommand, SteveCommandOptions } from "#lib/structures/commands/SteveCommand";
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
	description: "Edit your server's Steve settings.",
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
	public override async slashRun(interaction: GuildSlashCommandInteraction) {
		const modal = await this.buildModal(interaction);

		return interaction.showModal(modal);
	}

	private async buildModal(interaction: GuildSlashCommandInteraction) {
		const channelSelectMenus = await this.buildChannelSelectLabels(interaction);

		const modal = new ModalBuilder()
			.addLabelComponents(...channelSelectMenus)
			.setCustomId(`channelSettingsModal:${interaction.guildId}`)
			.setTitle(`${interaction.guild.name} Steve Channel Settings`);

		return modal;
	}

	private async buildChannelSelectLabels(interaction: GuildSlashCommandInteraction) {
		const memberlogSelectMenu = new ChannelSelectMenuBuilder()
			.setCustomId(`memberlogSelectMenu:${interaction.guildId}`)
			.addChannelTypes(ChannelType.GuildText);

		const reminderChannelSelectMenu = new ChannelSelectMenuBuilder()
			.setCustomId(`reminderChannelSelectMenu:${interaction.guildId}`)
			.addChannelTypes(ChannelType.GuildText);

		const serverlogSelectMenu = new ChannelSelectMenuBuilder()
			.setCustomId(`serverlogSelectMenu:${interaction.guildId}`)
			.addChannelTypes(ChannelType.GuildText);

		const [currentMemberlogId, currentReminderChannelId, currentServerlogId] =
			await this.container.settings.guilds.getChannelSettings(interaction.guildId);

		if (currentMemberlogId && interaction.guild.channels.cache.has(currentMemberlogId))
			memberlogSelectMenu.addDefaultChannels(currentMemberlogId);

		if (currentReminderChannelId && interaction.guild.channels.cache.has(currentReminderChannelId))
			reminderChannelSelectMenu.addDefaultChannels(currentReminderChannelId);

		if (currentServerlogId && interaction.guild.channels.cache.has(currentServerlogId))
			serverlogSelectMenu.addDefaultChannels(currentServerlogId);

		const memberlogLabel = new LabelBuilder().setLabel("Memberlog").setChannelSelectMenuComponent(memberlogSelectMenu);
		const reminderChannelLabel = new LabelBuilder()
			.setLabel("Reminder Channel")
			.setChannelSelectMenuComponent(reminderChannelSelectMenu);
		const serverlogLabel = new LabelBuilder().setLabel("Serverlog").setChannelSelectMenuComponent(serverlogSelectMenu);

		return [memberlogLabel, reminderChannelLabel, serverlogLabel];
	}
}
