import { LanguageKeys } from "#lib/i18n/index";
import { SteveT } from "#utils/i18n";
import { Utility } from "@sapphire/plugin-utilities-store";
import { Reminder } from "@steve/database";
import { ButtonBuilder, ButtonStyle, ContainerBuilder } from "discord.js";

export class ComponentsUtility extends Utility {
	public async buildReminderDisplay(
		reminders: Reminder[],
		page: number,
		shouldHidePrivateReminders: boolean,
		t: SteveT,
	) {
		const container = new ContainerBuilder()
			.addSectionComponents((titleSection) =>
				titleSection
					.addTextDisplayComponents((titleDisplay) =>
						titleDisplay.setContent(t(LanguageKeys.Commands.Reminders.View.Title)),
					)
					.setThumbnailAccessory((thumbnail) =>
						thumbnail
							.setDescription(t(LanguageKeys.Commands.Reminders.View.Thumbnail))
							.setURL("attachment://steve_peace.png"),
					),
			)
			.setAccentColor(0xadcb27);

		if (reminders.length > 0) {
			const totalReminders = await this.container.settings.users.remindersCount(reminders[0].userId);
			const totalPages = Math.max(1, Math.ceil(totalReminders / this.container.settings.users.reminderPageSize));

			for (const [index, reminder] of reminders.entries()) {
				if (index > 0) {
					container.addSeparatorComponents((separator) => separator);
				}

				const { friendlyDuration } = this.container.utilities.time;

				container.addSectionComponents((section) =>
					section
						.addTextDisplayComponents((display) =>
							display.setContent(
								t(LanguageKeys.Commands.Reminders.View.ContentDuration, {
									content:
										reminder.hideContent && shouldHidePrivateReminders
											? t(LanguageKeys.Commands.Reminders.View.Private)
											: reminder.content,
									duration: friendlyDuration(reminder.sendAt.getTime() - Date.now(), 3),
								}),
							),
						)
						.setButtonAccessory((cancelButton) =>
							cancelButton
								.setCustomId(`cancelReminder:${reminder.id}:${reminder.userId}:${page}`)
								.setLabel(t(LanguageKeys.Commands.Reminders.View.CancelButton))
								.setStyle(ButtonStyle.Danger),
						),
				);
			}

			if (totalPages > 1) {
				container.addActionRowComponents((row) =>
					row
						.addComponents(
							new ButtonBuilder()
								.setCustomId(`reminderPage:${reminders[0].userId}:${page - 1}`)
								.setDisabled(page === 0)
								.setLabel(t(LanguageKeys.Commands.Reminders.View.PreviousButton))
								.setStyle(ButtonStyle.Secondary),
						)
						.addComponents(
							new ButtonBuilder()
								.setCustomId(`reminderPage:${reminders[0].userId}:${page + 1}`)
								.setDisabled(page >= totalPages - 1)
								.setLabel(t(LanguageKeys.Commands.Reminders.View.NextButton))
								.setStyle(ButtonStyle.Secondary),
						),
				);
			}
		} else {
			container.addTextDisplayComponents((noneDisplay) =>
				noneDisplay.setContent(t(LanguageKeys.Commands.Reminders.View.NoReminders)),
			);
		}

		return container;
	}
}
