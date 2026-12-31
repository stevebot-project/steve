import { FT, T } from "#utils/language";

export const Add = {
	Embed: {
		Field: {
			BotName: FT<{ executor: string }>("logs/guildmember:add.embed.field.bot_name"),
			MemberName: T("logs/guildmember:add.embed.field.member_name"),
			Value: FT<{ duration: string }>("logs/guildmember:add.embed.field.value"),
		},
	},
};

export const BanAdd = {
	Embed: {
		Footer: FT<{ id: string }>("logs/guildmember:ban_add.embed.footer"),
		Title: FT<{ executor: string }>("logs/guildmember:ban_add.embed.title"),
	},
};

export const BanRemove = {
	Embed: {
		Footer: FT<{ id: string }>("logs/guildmember:ban_remove.embed.footer"),
		Title: FT<{ executor: string }>("logs/guildmember:ban_remove.embed.title"),
	},
};

export const Remove = {
	Embed: {
		DurationField: {
			Name: T("logs/guildmember:remove.embed.duration_field.name"),
			Value: FT<{ duration: string }>("logs/guildmember:remove.embed.duration_field.value"),
		},
		RolesField: {
			Name: T("logs/guildmember:remove.embed.roles_field.name"),
			ValueNone: T("logs/guildmember:remove.embed.roles_field.value_none"),
		},
	},
};

export const Update = {
	DisplayName: {
		Embed: {
			Field: {
				Name: T("logs/guildmember:update.display_name.embed.field.name"),
			},
		},
	},
	RoleChange: {
		Embed: {
			TitleAdd: FT<{ role: string; executor: string }>("logs/guildmember:update.role_change.embed.title_add"),
			TitleRemove: FT<{ role: string; executor: string }>("logs/guildmember:update.role_change.embed.title_remove"),
		},
	},
};

export const EmbedFooter = FT<{ id: string }>("logs/guildmember:embed_footer");
