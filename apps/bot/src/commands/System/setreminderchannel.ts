import { LanguageKeys } from "#lib/i18n/index";
import { GuildSlashCommandInteraction, SteveCommand, SteveCommandOptions } from "#lib/structures/commands/SteveCommand";
import { SteveT } from "#utils/i18n";
import { ApplyOptions, RegisterChatInputCommand } from "@sapphire/decorators";
import { channelMention, ChannelType, InteractionContextType, PermissionFlagsBits } from "discord.js";

@ApplyOptions<SteveCommandOptions>({
	description: "Set or unset this server's reminder channel.",
	guildOnly: true,
	shouldDefer: true,
})
@RegisterChatInputCommand((builder, command) =>
	builder
		.setName(command.name)
		.setDescription(command.description)
		.setContexts(InteractionContextType.Guild)
		.setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
		.addChannelOption((option) =>
			option
				.setName("channel")
				.setDescription("What channel would you like to use as the reminder channel?")
				.setRequired(true)
				.addChannelTypes(ChannelType.GuildText),
		),
)
export default class extends SteveCommand {
	public override async slashRun(interaction: GuildSlashCommandInteraction, t: SteveT) {
		const channel = interaction.options.getChannel<ChannelType.GuildText>("channel", true);

		const reminderChannel = await this.container.settings.guilds.getReminderChannel(interaction.guild.id);
		if (reminderChannel && reminderChannel === channel.id) {
			return interaction.editReply(
				t(LanguageKeys.Commands.System.SetReminderChannelAlreadyExists, { mention: channelMention(reminderChannel) }),
			);
		}

		await this.container.settings.guilds.setReminderChannel(interaction.guild.id, channel.id);

		return interaction.editReply(
			t(LanguageKeys.Commands.System.SetReminderChannelSuccess, { mention: channelMention(channel.id) }),
		);
	}
}
