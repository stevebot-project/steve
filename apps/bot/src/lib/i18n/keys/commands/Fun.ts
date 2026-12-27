import { FT, T } from "#utils/language";

export const Audino = {
	Alt: T("commands/fun:audino.alt"),
};

export const F = {
	Alt: T("commands/fun:f.alt"),
};

export const Roll = {
	EmojiResponse: FT<{ emoji: string; result: string }>("commands/fun:roll.emoji_response"),
	Response: T("commands/fun:roll.response"),
};
