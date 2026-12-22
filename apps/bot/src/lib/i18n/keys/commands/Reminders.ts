import { FT } from "#utils/i18n";

export const Set = {
	Success: FT<{ duration: string }>("commands/remind:set.success"),
};

export const Task = {
	Reminder: FT<{ user: string; content: string }>("commands/remind:task.reminder"),
};
