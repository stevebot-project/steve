import { FT, T } from "#utils/language";

export const Set = {
	DurationError: T("commands/remind:set.duration_error"),
	Success: FT<{ duration: string }>("commands/remind:set.success"),
};

export const View = {
	CancelButton: T("commands/remind:view.cancel_button"),
	ContentDuration: FT<{ content: string; duration: string }>("commands/remind:view.content_duration"),
	NextButton: T("commands/remind:view.next_button"),
	NoReminders: T("commands/remind:view.no_reminders"),
	PreviousButton: T("commands/remind:view.previous_button"),
	Private: T("commands/remind:view.private"),
	Thumbnail: T("commands/remind:view.thumbnail"),
	Title: T("commands/remind:view.title"),
};

export const Task = {
	Reminder: FT<{ user: string; content: string }>("commands/remind:task.reminder"),
};
