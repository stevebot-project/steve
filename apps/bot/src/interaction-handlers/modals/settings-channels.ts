import { ApplyOptions } from "@sapphire/decorators";
import { InteractionHandler, InteractionHandlerOptions, InteractionHandlerTypes } from "@sapphire/framework";
import { ModalSubmitInteraction } from "discord.js";

@ApplyOptions<InteractionHandlerOptions>({ interactionHandlerType: InteractionHandlerTypes.ModalSubmit })
export default class extends InteractionHandler {
	public parse(interaction: ModalSubmitInteraction) {
		const [prefix] = interaction.customId.split(":");

		return prefix === "channelSettingsModal" ? this.some() : this.none();
	}

	public async run(interaction: ModalSubmitInteraction<"cached">) {
		const getChannelId = (menuName: string) =>
			interaction.fields.getSelectedChannels(`${menuName}:${interaction.guildId}`)?.first()?.id ?? null;

		const memberlogId = getChannelId("memberlogSelectMenu");
		const reminderChannelId = getChannelId("reminderChannelSelectMenu");
		const serverlogId = getChannelId("serverlogSelectMenu");

		const [currentMemberlogId, currentReminderChannelId, currentServerlogId] =
			await this.container.settings.guilds.getChannelSettings(interaction.guildId);

		if (memberlogId && memberlogId !== currentMemberlogId)
			await this.container.settings.guilds.setMemberlogChannel(interaction.guildId, memberlogId);

		if (reminderChannelId && reminderChannelId !== currentReminderChannelId)
			await this.container.settings.guilds.setReminderChannel(interaction.guildId, reminderChannelId);

		if (serverlogId && serverlogId !== currentServerlogId)
			await this.container.settings.guilds.setServerlogChannel(interaction.guildId, serverlogId);
	}
}
