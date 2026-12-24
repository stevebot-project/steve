import SettingsProvider from "#lib/database/SettingsProvider";
import { ComponentsUtility } from "#root/src/utilities/components";
import { GuildLoggingUtility } from "#root/src/utilities/logs";
import { TimeUtility } from "#root/src/utilities/time";

declare module "@sapphire/framework" {
	interface Preconditions {
		isOwner: never;
	}
}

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

declare module "@sapphire/plugin-utilities-store" {
	interface Utilities {
		components: ComponentsUtility;
		time: TimeUtility;
		logs: GuildLoggingUtility;
	}
}
