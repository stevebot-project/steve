export const enum GuildLogColors {
	BLUE = 0x3a34eb,
	PINK = 0xfc0ce8,
	PURPLE = 0xb942f4,
	RED = 0xe83535,
	REDORANGE = 0xf49e42,
	TURQUOISE = 0x61e3f9,
	YELLOW = 0xffd944,
}

export const enum LogChannel {
	Memberlog = "channelMemberlog",
	Serverlog = "channelServerlog",
}

export enum LogEvent {
	ChannelCreate = "logEventChannelCreate",
	ChannelDelete = "logEventChannelDelete",
	ChannelUpdate = "logEventChannelUpdate",
	EmojiCreate = "logEventEmojiCreate",
	EmojiDelete = "logEventEmojiDelete",
	EmojiUpdate = "logEventEmojiUpdate",
	GuildBanAdd = "logEventGuildBanAdd",
	GuildBanRemove = "logEventGuildBanRemove",
	GuildMemberAdd = "logEventGuildMemberAdd",
	GuildMemberRemove = "logEventGuildMemberRemove",
	GuildMemberUpdate = "logEventGuildMemberUpdate",
	InviteCreate = "logEventInviteCreate",
	InviteDelete = "logEventInviteDelete",
	MessageDelete = "logEventMessageDelete",
	MessageDeleteBulk = "logEventMessageDeleteBulk",
	RoleCreate = "logEventRoleCreate",
	RoleDelete = "logEventRoleDelete",
	RoleUpdate = "logEventRoleUpdate",
}
