import { FT } from "#utils/language";

export const Create = {
	Embed: {
		Title: FT<{ name: string }>("logs/emoji:create.embed.title"),
	},
};

export const Delete = {
	Embed: {
		Title: FT<{ name: string }>("logs/emoji:delete.embed.title"),
	},
};

export const EmbedFooter = FT<{ id: string }>("logs/emoji:embed_footer");
