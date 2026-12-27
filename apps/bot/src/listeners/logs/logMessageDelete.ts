import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { friendlyDuration } from "#utils/time";
import { ApplyOptions } from "@sapphire/decorators";
import { EmbedBuilder, Events, Message, PartialMessage } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.MessageDelete, channel: LogChannel.Serverlog })
export default class extends LogListener<Events.MessageDelete> {
	protected async buildEmbeds(t: SteveT, message: Message | PartialMessage) {
		if (message.channel.isDMBased()) return [];

		const content =
			message.content && message.content.length < 4096
				? message.content
				: t(LanguageKeys.Logs.Message.DeleteUnableToDisplay);

		const parent = message.channel.parent ? ` (${message.channel.parent.name})` : "";

		const timeSinceSend = friendlyDuration(Date.now() - message.createdTimestamp);

		const embed = new EmbedBuilder()
			.setColor(GuildLogColors.REDORANGE)
			.setDescription(content)
			.setFooter({ text: t(LanguageKeys.Logs.Message.DeleteEmbedFooter, { id: message.id, time: timeSinceSend }) })
			.setTimestamp()
			.setTitle(t(LanguageKeys.Logs.Message.DeleteEmbedTitle, { channel: message.channel.name, parent }));

		if (message.author) {
			const displayName = message.member?.displayName ?? message.author.displayName;
			const authorName =
				message.author.username === displayName ? message.author.tag : `${displayName} (${message.author.tag})`;

			embed.setAuthor({ name: authorName, iconURL: message.author.displayAvatarURL() });
		}

		return [embed];
	}
}
