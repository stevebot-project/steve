import { FT, T } from "#utils/language";

export const Whois = {
	Embed: {
		DateValue: FT<{ duration: string; date: string }>("commands/info:whois.embed.date_value"),
		Fields: {
			AccountCreatedName: T("commands/info:whois.embed.fields.account_created_name"),
			DisplayNameName: T("commands/info:whois.embed.fields.display_name_name"),
			JoinedGuildName: T("commands/info:whois.embed.fields.joined_guild_name"),
			RolesName: T("commands/info:whois.embed.fields.roles_name"),
		},
		Footer: FT<{ id: string }>("commands/info:whois.embed.footer"),
	},
	Errors: {
		MemberNotFound: T("commands/info:whois.errors.member_not_found"),
	},
};
