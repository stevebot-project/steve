import { FT, T } from "#utils/language";

export const Create = {
	Embed: {
		Title: FT<{ channel: string }>("logs/invite:create.embed.title"),
	},
};

export const Delete = {
	Embed: {
		Title: FT<{ channel: string }>("logs/invite:delete.embed.title"),
	},
};

export const EmbedFooter = FT<{ code: string }>("logs/invite:embed_footer");
export const UnknownChannel = T("logs/invite:unknown_channel");
