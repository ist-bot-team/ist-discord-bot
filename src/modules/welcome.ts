// Send welcome message to new users

import * as Discord from "discord.js";
import * as Builders from "@discordjs/builders";

import { CommandDescriptor } from "../bot.d";
import * as utils from "./utils";
import logger from "../logger";
import type { DbClient } from "../db";

async function getWelcomeChannel(
	db: DbClient,
	client: Discord.Client,
): Promise<Discord.TextChannel | null> {
	const id = (
		await db.orm.public.Config.where({
			key: "welcome:channel_id",
		}).first()
	)?.value;
	if (id === undefined) {
		return null;
	}
	return (await client.channels.fetch(id)) as Discord.TextChannel | null;
}

export async function handleGuildJoin(
	member: Discord.GuildMember,
	db: DbClient,
): Promise<void> {
	const channel = await getWelcomeChannel(db, member.client);
	const message = (
		await db.orm.public.Config.where({ key: "welcome:message" }).first()
	)?.value;
	if (channel !== null && message != undefined) {
		channel.send(message.replace(/\$USER/g, member.user.toString()));
	}
}

export function provideCommands(): CommandDescriptor[] {
	const cmd = new Builders.SlashCommandBuilder()
		.setName("welcome")
		.setDescription("Send a welcome message when someone joins the server");
	cmd.addSubcommand(
		new Builders.SlashCommandSubcommandBuilder()
			.setName("set-channel")
			.setDescription("Set where messages will be sent")
			.addChannelOption(
				new Builders.SlashCommandChannelOption()
					.setName("channel")
					.setDescription("Where welcome messages will be sent")
					.setRequired(true),
			),
	);
	cmd.addSubcommand(
		new Builders.SlashCommandSubcommandBuilder()
			.setName("set-message")
			.setDescription("Set which message will be sent when someone joins")
			.addStringOption(
				new Builders.SlashCommandStringOption()
					.setName("message")
					.setDescription(
						"Message that will be sent; use $USER to tag the new member",
					)
					.setRequired(true),
			),
	);
	cmd.addSubcommand(
		new Builders.SlashCommandSubcommandBuilder()
			.setName("view")
			.setDescription("View welcome message settings"),
	);
	return [{ builder: cmd, handler: handleCommand }];
}

export async function handleCommand(
	interaction: Discord.ChatInputCommandInteraction,
	db: DbClient,
): Promise<void> {
	try {
		switch (interaction.options.getSubcommand()) {
			case "set-channel": {
				const channel = interaction.options.getChannel(
					"channel",
					true,
				) as Discord.GuildChannel;
				if (!channel.isTextBased()) {
					await interaction.editReply(
						utils.XEmoji + "Channel must be a text channel.",
					);
				} else {
					await db.orm.public.Config.upsert({
						update: { value: channel.id },
						create: {
							key: "welcome:channel_id",
							value: channel.id,
						},
					});
					logger.info({ channel }, "Set welcome channel");
					await interaction.editReply(
						utils.CheckMarkEmoji +
							`Welcome channel successfully set as <#${channel.id}>.`,
					);
				}
				break;
			}
			case "set-message": {
				const message = interaction.options.getString("message", true);
				const value = message.replace(/\\n/g, "\n");
				await db.orm.public.Config.upsert({
					update: { value },
					create: { key: "welcome:message", value },
				});
				logger.info({ message }, "Set welcome message");
				await interaction.editReply(
					utils.CheckMarkEmoji + `Welcome message successfully set.`,
				);
				break;
			}
			case "view": {
				const getSetting = async (s: string) =>
					(
						await db.orm.public.Config.where({
							key: `welcome:${s}`,
						}).first()
					)?.value;
				const message = (await getSetting("message")) ?? "[NONE]";
				const channelId = await getSetting("channel");
				const channel = channelId ? `<#${channelId}>` : "[NONE]";
				await interaction.editReply({
					embeds: [
						new Discord.EmbedBuilder()
							.setTitle("Welcome Message Settings")
							.setDescription(`**Message:** ${message}`)
							.addFields({
								name: "Channel",
								value: channel,
								inline: true,
							}),
					],
				});
				break;
			}
		}
	} catch (e) {
		logger.error(e, "Error while handling welcome command");
		await interaction.editReply(utils.XEmoji + "Something went wrong.");
	}
}
