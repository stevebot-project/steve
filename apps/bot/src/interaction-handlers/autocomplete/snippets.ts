import { ApplyOptions } from "@sapphire/decorators";
import { InteractionHandler, InteractionHandlerOptions, InteractionHandlerTypes } from "@sapphire/framework";
import { AutocompleteInteraction } from "discord.js";

@ApplyOptions<InteractionHandlerOptions>({
	interactionHandlerType: InteractionHandlerTypes.Autocomplete,
})
export class AutocompleteHandler extends InteractionHandler {
	public parse(interaction: AutocompleteInteraction) {
		if (interaction.commandName === "snippet" || interaction.commandName === "snippets-manage") {
			return interaction.inCachedGuild() ? this.some() : this.none();
		}

		return this.none();
	}

	public async run(interaction: AutocompleteInteraction<"cached">) {
		const query = interaction.options.getFocused().toLowerCase();

		const snippets = query
			? await this.container.settings.snippets.searchSnippetsByName(interaction.guildId, query)
			: await this.container.settings.snippets.getGuildSnippets(interaction.guildId);

		const response = snippets.map((snippet) => ({ name: snippet.name, value: snippet.name })).slice(0, 25);

		return interaction.respond(response);
	}
}
