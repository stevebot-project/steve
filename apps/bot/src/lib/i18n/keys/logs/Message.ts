import { FT, T } from "#utils/language";

export const BulkEmbedFooter = FT<{ id: string }>("logs/message:bulk.embed.footer");
export const BulkEmbedTitle = FT<{ size: number; channel: string }>("logs/message:bulk.embed.title");
export const DeleteEmbedFooter = FT<{ id: string; time: string }>("logs/message:delete.embed.footer");
export const DeleteEmbedTitle = FT<{ channel: string; parent: string }>("logs/message:delete.embed.title");
export const DeleteUnableToDisplay = T("logs/message:delete.unable_to_display");
