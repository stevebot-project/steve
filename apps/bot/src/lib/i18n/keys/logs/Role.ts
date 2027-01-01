import { FT } from "#utils/language";

export const Create = {
	Embed: {
		Title: FT<{ name: string }>("logs/role:create.embed.title"),
	},
};

export const Delete = {
	Embed: {
		Title: FT<{ name: string }>("logs/role:delete.embed.title"),
	},
};

export const Update = {
	NameChange: {
		Embed: {
			Title: FT<{ oldName: string; newName: string }>("logs/role:update.name_change.embed.title"),
		},
	},
};

export const EmbedFooter = FT<{ id: string }>("logs/role:embed_footer");
