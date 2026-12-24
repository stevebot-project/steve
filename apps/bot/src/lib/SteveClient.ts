import SettingsProvider from "#lib/database/SettingsProvider";
import { STEVE_CLIENT_OPTIONS } from "#lib/setup/config";
import { SapphireClient, container } from "@sapphire/framework";
import { Events } from "discord.js";

export class SteveClient extends SapphireClient {
	public dev = process.env.NODE_ENV !== "production";

	public constructor() {
		super(STEVE_CLIENT_OPTIONS);

		this.delayScheduledTasksUntilReady();
	}

	public override async login() {
		container.settings = new SettingsProvider();

		const token = this.dev ? process.env.DISCORD_TOKEN_DEV : process.env.DISCORD_TOKEN_PROD;

		return super.login(token);
	}

	private delayScheduledTasksUntilReady() {
		const ready = new Promise((resolve) => this.once(Events.ClientReady, resolve));

		const run = container.tasks.run.bind(container.tasks);
		container.tasks.run = async (task) => ready.then(() => run(task));
	}
}
