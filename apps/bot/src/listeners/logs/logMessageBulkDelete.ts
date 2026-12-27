import { LanguageKeys } from "#lib/i18n/index";
import { LogListener, LogListenerOptions } from "#lib/structures/listeners/LogListener";
import { GuildLogColors, LogChannel } from "#lib/types/Enums";
import { SteveT } from "#utils/language";
import { fetchExecutor } from "#utils/logs";
import { ApplyOptions } from "@sapphire/decorators";
import { AuditLogEvent, EmbedBuilder, Events, GuildTextBasedChannel, Message, ReadonlyCollection } from "discord.js";

@ApplyOptions<LogListenerOptions>({ event: Events.MessageBulkDelete, channel: LogChannel.Serverlog })
export default class extends LogListener<Events.MessageBulkDelete> {
	protected async buildEmbeds(
		t: SteveT,
		messages: ReadonlyCollection<string, Message<true>>,
		channel: GuildTextBasedChannel,
	) {
		const executor = await fetchExecutor(channel.guild, AuditLogEvent.MessageBulkDelete);

		const parent = channel.parent ? ` (${channel.parent.name})` : "";
		const channelName = `${channel.name}${parent}`;

		const embed = new EmbedBuilder()
			.setAuthor({ name: executor.name, iconURL: executor.avatar })
			.setColor(GuildLogColors.REDORANGE)
			.setFooter({ text: t(LanguageKeys.Logs.Message.BulkEmbedFooter, { id: channel.id }) })
			.setTimestamp()
			.setTitle(t(LanguageKeys.Logs.Message.BulkEmbedTitle, { size: messages.size, channel: channelName }));

		return [embed];
	}
}
