import { reportError } from "#utils/errors";
import { Listener, ListenerErrorPayload } from "@sapphire/framework";

export default class extends Listener {
	public run(error: unknown, { piece }: ListenerErrorPayload) {
		reportError(error, { listener: piece.name });
	}
}
