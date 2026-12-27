import { buildReminderDisplay } from "#utils/components";
import { useT } from "#utils/language";
import { ApplyOptions } from "@sapphire/decorators";
import { InteractionHandler, InteractionHandlerOptions, InteractionHandlerTypes } from "@sapphire/framework";
import { fetchT } from "@sapphire/plugin-i18next";
import { AttachmentBuilder, ButtonInteraction } from "discord.js";

@ApplyOptions<InteractionHandlerOptions>({ interactionHandlerType: InteractionHandlerTypes.Button })
export default class extends InteractionHandler {
	public parse(interaction: ButtonInteraction) {
		const [prefix, userId, page] = interaction.customId.split(":");

		if (prefix !== "reminderPage") return this.none();
		if (interaction.user.id !== userId) return this.none();

		return this.some({ userId, page: Number(page) });
	}

	public async run(interaction: ButtonInteraction, { userId, page }: InteractionHandler.ParseResult<this>) {
		await interaction.deferUpdate();

		const t = useT(await fetchT(interaction));

		const newPageReminders = await this.container.settings.users.getReminders(userId, page);
		const newDisplay = await buildReminderDisplay(newPageReminders, page, interaction.inGuild(), t);

		return interaction.editReply({
			allowedMentions: { parse: [] },
			components: [newDisplay],
			files: [new AttachmentBuilder("./assets/images/pfp/steve_peace.png")],
		});
	}
}
