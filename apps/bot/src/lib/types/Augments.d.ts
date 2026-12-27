import SettingsProvider from "#lib/database/SettingsProvider";

declare module "@sapphire/pieces" {
	interface Container {
		settings: SettingsProvider;
	}
}

declare module "@sapphire/plugin-scheduled-tasks" {
	interface ScheduledTasks {
		reminder: { id: string };
	}
}
