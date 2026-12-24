import { container } from "@sapphire/framework";
import { PrismaClient } from "@steve/database";
import { Snowflake } from "discord.js";

export default class UserSettings {
	public readonly reminderPageSize = 5;

	private prisma: PrismaClient;

	public constructor(prisma: PrismaClient) {
		this.prisma = prisma;
	}

	public async cancelReminder(id: string, force = false) {
		if (force) await container.tasks.delete(id);

		return this.prisma.reminder.delete({
			where: { id },
		});
	}

	public async getReminders(userId: Snowflake, page: number) {
		return this.prisma.reminder.findMany({
			where: { userId },
			orderBy: { sendAt: "asc" },
			skip: page * this.reminderPageSize,
			take: this.reminderPageSize,
		});
	}

	public async getReminderById(id: string) {
		return this.prisma.reminder.findUnique({
			where: { id },
		});
	}

	public async remindersCount(userId: Snowflake) {
		return this.prisma.reminder.count({ where: { userId } });
	}

	public async setReminder(
		content: string,
		channelId: Snowflake,
		userId: Snowflake,
		duration: number,
		hideContent: boolean,
	) {
		const sendAt = Date.now() + duration;

		const reminder = await this.prisma.reminder.create({
			data: {
				channelId,
				content,
				hideContent,
				sendAt: new Date(sendAt),
				user: { connectOrCreate: { where: { id: userId }, create: { id: userId } } },
			},
		});

		const payload = { id: reminder.id };

		return container.tasks.create(
			{ name: "reminder", payload },
			{ customJobOptions: { jobId: reminder.id }, delay: duration, repeated: false },
		);
	}
}
