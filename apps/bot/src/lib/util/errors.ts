import { LanguageKeys } from "#lib/i18n/index";
import { useT } from "#utils/language";
import { container } from "@sapphire/framework";
import { fetchT } from "@sapphire/plugin-i18next";
import * as Sentry from "@sentry/node";
import { DiscordAPIError, Interaction, MessageFlags, RESTJSONErrorCodes } from "discord.js";

type Tags = Record<string, string | null | undefined>;

function isPermissionError(error: unknown) {
	return (
		error instanceof DiscordAPIError &&
		(error.code === RESTJSONErrorCodes.MissingPermissions || error.code === RESTJSONErrorCodes.MissingAccess)
	);
}

export function reportError(error: unknown, tags: Tags = {}) {
	if (isPermissionError(error)) return;

	Sentry.captureException(error, { tags });
}

export async function replyWithError(interaction: Interaction, error: unknown) {
	try {
		if (interaction.isAutocomplete()) {
			if (!interaction.responded) await interaction.respond([]);
			return;
		}

		const t = useT(await fetchT(interaction));

		const { MissingPermissions, Unexpected } = LanguageKeys.General.Errors;

		const content = t(isPermissionError(error) ? MissingPermissions : Unexpected);

		if (interaction.isCommand() && interaction.deferred && !interaction.replied) {
			await interaction.editReply({ content });
		} else if (interaction.deferred || interaction.replied) {
			await interaction.followUp({ content, flags: MessageFlags.Ephemeral });
		} else {
			await interaction.reply({ content, flags: MessageFlags.Ephemeral });
		}
	} catch (replyError) {
		container.logger.warn("Could not tell the user about an error", replyError);
	}
}
