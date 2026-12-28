import { reportError } from "#utils/errors";
import { Listener } from "@sapphire/framework";

export default class extends Listener {
	public run(error: Error) {
		this.container.logger.error(error);
		reportError(error);
	}
}
