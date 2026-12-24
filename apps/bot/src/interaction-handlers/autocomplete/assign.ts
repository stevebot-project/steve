import { SteveGuild } from "#lib/structures/SteveGuild";
import { ApplyOptions } from "@sapphire/decorators";
import { InteractionHandler, InteractionHandlerOptions, InteractionHandlerTypes } from "@sapphire/framework";
import { AutocompleteInteraction } from "discord.js";

@ApplyOptions<InteractionHandlerOptions>({
	interactionHandlerType: InteractionHandlerTypes.Autocomplete,
})
export class AutocompleteHandler extends InteractionHandler {
	public parse(interaction: AutocompleteInteraction) {
		if (interaction.commandName === "assign" || interaction.commandName === "assign-manage") {
			return interaction.inCachedGuild() ? this.some() : this.none();
		}

		return this.none();
	}

	public async run(interaction: AutocompleteInteraction<"cached">) {
		const query = interaction.options.getFocused();
		const guild = await SteveGuild.get(interaction.guild);
		const assignableRoles = guild.settings!.roleAssignable;

		const response = interaction.guild.roles.cache
			.filter((r) => assignableRoles.includes(r.id))
			.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()))
			.map((r) => ({ name: r.name, value: r.name }))
			.slice(0, 25);

		return interaction.respond(response);
	}
}
