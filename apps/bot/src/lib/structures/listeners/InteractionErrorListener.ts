import { replyWithError, reportError } from "#utils/errors";
import { Command, InteractionHandler, Listener } from "@sapphire/framework";
import { Interaction } from "discord.js";

interface InteractionErrorPayload {
	interaction: Interaction;
	command?: Command;
	handler?: InteractionHandler;
}

export abstract class InteractionErrorListener extends Listener {
	public async run(error: unknown, { interaction, command, handler }: InteractionErrorPayload) {
		reportError(error, { command: command?.name, handler: handler?.name, guildId: interaction.guildId });

		await replyWithError(interaction, error);
	}
}
