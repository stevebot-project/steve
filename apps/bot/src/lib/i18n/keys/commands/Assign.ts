import { FT } from "#utils/language";

export const Assign = {
	Errors: {
		NotAssignableByBot: FT<{ name: string }>("commands/assign:assign.errors.not_assignable_by_bot"),
		NotSelfAssignable: FT<{ name: string }>("commands/assign:assign.errors.not_self_assignable"),
	},
	Success: {
		RoleAssigned: FT<{ name: string }>("commands/assign:assign:success.role_assigned"),
		RoleRemoved: FT<{ name: string }>("commands/assign:assign.success.role_removed"),
	},
};

export const AssignManage = {
	Errors: {
		AlreadyAssignable: FT<{ name: string }>("commands/assign:assign_manage.errors.already_assignable"),
		AlreadyNotAssignable: FT<{ name: string }>("commands/assign:assign_manage.errors.already_not_assignable"),
	},
	Success: {
		RoleAssignable: FT<{ name: string }>("commands/assign:assign_manage.success.role_assignable"),
		RoleNotAssignable: FT<{ name: string }>("commands/assign:assign_manage.success.role_not_assignable"),
	},
};

export const Errors = {
	RoleNotFound: FT<{ name: string }>("commands/assign:assign.errors.role_not_found"),
};
