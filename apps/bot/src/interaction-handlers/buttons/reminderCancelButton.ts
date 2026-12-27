import { buildReminderDisplay } from "#utils/components";
import { useT } from "#utils/language";
import { ApplyOptions } from "@sapphire/decorators";
import { InteractionHandler, InteractionHandlerOptions, InteractionHandlerTypes } from "@sapphire/framework";
import { fetchT } from "@sapphire/plugin-i18next";
import { AttachmentBuilder, ButtonInteraction } from "discord.js";

@ApplyOptions<InteractionHandlerOptions>({ interactionHandlerType: InteractionHandlerTypes.Button })
export default class extends InteractionHandler {
	public parse(interaction: ButtonInteraction) {
		const [prefix, reminderId, userId, page] = interaction.customId.split(":");

		if (prefix !== "cancelReminder") return this.none();
		if (userId !== interaction.user.id) return this.none();

		return this.some({ reminderId, userId, page: Number(page) });
	}

	public async run(interaction: ButtonInteraction, { reminderId, userId, page }: InteractionHandler.ParseResult<this>) {
		const reminder = await this.container.settings.users.getReminderById(reminderId);
		if (reminder) await this.container.settings.users.cancelReminder(reminderId, true);

		const t = useT(await fetchT(interaction));

		const remainingReminders = await this.container.settings.users.getReminders(userId, page);
		const newDisplay = await buildReminderDisplay(remainingReminders, page, interaction.inGuild(), t);

		return interaction.update({
			allowedMentions: { parse: [] },
			components: [newDisplay],
			files: [new AttachmentBuilder("./assets/images/pfp/steve_peace.png")],
		});
	}
}
