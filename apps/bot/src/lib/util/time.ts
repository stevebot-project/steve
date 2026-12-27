import { Duration, DurationFormatter } from "@sapphire/duration";
import { Timestamp } from "@sapphire/timestamp";

export const defaultDateFormat = new Timestamp("YYYY MMM D");

export const friendlyDuration = (duration: number, precision = 2) => {
	const formatter = new DurationFormatter();

	return formatter.format(duration, precision);
};

export const parseDuration = (input: string) => {
	const duration = new Duration(input);

	return duration ? duration.offset : null;
};
