import { FT, T } from "#utils/language";

export const EvalError = FT<{ result: string; time: string }>("commands/system:eval_error");
export const EvalOutput = FT<{ result: string; time: string }>("commands/system:eval_output");
export const EvalSendConsole = FT<{ time: string }>("commands/system:eval_send_console");
export const FeedbackModalInputLabel = T("commands/system:feedback_modal_input_label");
export const FeedbackModalInputPlaceholder = T("commands/system:feedback_modal_input_placeholder");
export const FeedbackModalTitle = T("commands/system:feedback_modal_title");
export const FeedbackSubmissionFailure = T("commands/system:feedback_submission_failure");
export const FeedbackSubmissionSuccess = T("commands/system:feedback_submission_success");
export const PingSuccess = FT<{ latency: number }>("commands/system:ping_success");
export const SettingsChannelsMemberlogLabel = T("commands/system:settings-channels_memberlog_label");
export const SettingsChannelsModalTitle = FT<{ guild: string }>("commands/system:settings-channels_modal_title");
export const SettingsChannelsNotSet = T("commands/system:settings-channels_not_set");
export const SettingsChannelsReminderChannelLabel = T("commands/system:settings-channels_reminder_channel_label");
export const SettingsChannelsServerlogLabel = T("commands/system:settings-channels_serverlog_label");
