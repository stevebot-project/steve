import { reportError } from "#utils/errors";
import { Listener } from "@sapphire/framework";
import { ScheduledTask } from "@sapphire/plugin-scheduled-tasks";

export default class extends Listener {
	public run(error: unknown, task: ScheduledTask) {
		reportError(error, { task: task.name });
	}
}
