import { LanguageKeys } from "#lib/i18n/index";
import { useT } from "#utils/i18n";
import { ApplyOptions, RegisterChatInputCommand } from "@sapphire/decorators";
import { container } from "@sapphire/framework";
import { fetchT } from "@sapphire/plugin-i18next";
import { Subcommand, SubcommandOptions } from "@sapphire/plugin-subcommands";
import { AttachmentBuilder, ChatInputCommandInteraction, MessageFlags } from "discord.js";

@ApplyOptions<SubcommandOptions>({
	description: "Create, view, or cancel reminders.",
	subcommands: [
		{ name: "set", chatInputRun: "set" },
		{ name: "view", chatInputRun: "view" },
	],
})
@RegisterChatInputCommand((builder, command) =>
	builder
		.setName(command.name)
		.setDescription(command.description)
		.addSubcommand((subcommand) =>
			subcommand
				.setName("set")
				.setDescription("Set a new reminder")
				.addStringOption((option) =>
					option
						.setName("content")
						.setDescription("What would you like your reminder to say?")
						.setRequired(true)
						.setMaxLength(140),
				)
				.addStringOption((option) =>
					option.setName("duration").setDescription("In how long should you get this reminder?").setRequired(true),
				),
		)
		.addSubcommand((subcommand) => subcommand.setName("view").setDescription("View a list of your current reminders")),
)
export default class extends Subcommand {
	public get userSettings() {
		return container.settings.users;
	}

	public async set(interaction: ChatInputCommandInteraction) {
		await interaction.deferReply();
		const t = useT(await fetchT(interaction));

		const content = interaction.options.getString("content", true);

		const { friendlyDuration, parseDuration } = this.container.utilities.time;
		const duration = parseDuration(interaction.options.getString("duration", true));
		if (!duration) return interaction.editReply(t(LanguageKeys.Commands.Reminders.Set.DurationError));

		const channelId = await this.parseReminderChannel(interaction);
		const hideContent = !interaction.inGuild();

		await this.userSettings.setReminder(content, channelId, interaction.user.id, duration, hideContent);

		return interaction.editReply(
			t(LanguageKeys.Commands.Reminders.Set.Success, { duration: friendlyDuration(duration) }),
		);
	}

	public async view(interaction: ChatInputCommandInteraction) {
		await interaction.deferReply();
		const t = useT(await fetchT(interaction));

		const reminders = await this.userSettings.getReminders(interaction.user.id, 0);
		const reminderDisplay = await this.container.utilities.components.buildReminderDisplay(
			reminders,
			0,
			interaction.inGuild(),
			t,
		);

		return interaction.editReply({
			allowedMentions: { parse: [] },
			components: [reminderDisplay],
			content: null,
			files: [new AttachmentBuilder("./assets/images/pfp/steve_peace.png")],
			flags: MessageFlags.IsComponentsV2,
		});
	}

	private async parseReminderChannel(interaction: ChatInputCommandInteraction) {
		if (!interaction.channel) {
			const dmChannel = interaction.user.dmChannel ?? (await interaction.user.createDM());
			return dmChannel.id;
		}

		if (interaction.inCachedGuild()) {
			const guild = await this.container.settings.guilds.getGuild(interaction.guild.id);
			if (guild?.channelReminder) return guild.channelReminder;
		}

		return interaction.channelId;
	}
}
