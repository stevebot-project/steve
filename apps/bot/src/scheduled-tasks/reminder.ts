import { LanguageKeys } from "#lib/i18n/index";
import { useT } from "#utils/language";
import { container } from "@sapphire/framework";
import { fetchT } from "@sapphire/plugin-i18next";
import { ScheduledTask } from "@sapphire/plugin-scheduled-tasks";
import { userMention } from "discord.js";

export default class extends ScheduledTask {
	public async run(payload: { id: string }) {
		const reminder = await container.settings.users.getReminderById(payload.id);
		if (!reminder) return;

		const channel = await this.container.client.channels.fetch(reminder.channelId);

		if (!channel || !channel.isSendable()) {
			const user = await this.container.client.users.fetch(reminder.userId);

			await this.container.settings.users.cancelReminder(reminder.id);

			return user.send({ content: reminder.content });
		}

		await this.container.settings.users.cancelReminder(reminder.id);

		const t = useT(await fetchT(channel));

		return channel.send(
			t(LanguageKeys.Commands.Reminders.Task.Reminder, {
				user: userMention(reminder.userId),
				content: reminder.content,
			}),
		);
	}
}
