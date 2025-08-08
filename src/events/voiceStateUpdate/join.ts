import { VoiceState, ChannelType, PermissionFlagsBits } from "discord.js";
import { vcConfig } from "../../utils/constants.js";
import { createVCEmbed, createVCButtons } from "../../utils/components.js";
import { createMonitor } from "../../database/queries.js";
import { workOnStreak } from "../../utils/misc.js";

export default async (oldState: VoiceState, newState: VoiceState) => {
  try {
    const member = newState.member;

    if (!member || !newState.channel) return;

    const joinedChannelId = newState.channel.id;
    const configEntry = vcConfig[joinedChannelId];

    if (!configEntry) {
      await workOnStreak(newState.channel, member);
      return;
    }

    const guild = newState.guild;
    const categoryId = newState.channel.parentId;

    // Build permission overwrites
    const permissionOverwrites = [];

    if (configEntry.permissions) {
      // Deny @everyone from connecting
      permissionOverwrites.push({
        id: guild.roles.everyone.id,
        deny: [PermissionFlagsBits.Connect],
      });

      // Allow specified roles to connect
      for (const roleId of configEntry.permissions) {
        permissionOverwrites.push({
          id: roleId,
          allow: [PermissionFlagsBits.Connect],
        });
      }
    }

    const tempVC = await guild.channels.create({
      name: `${configEntry.name}`,
      type: ChannelType.GuildVoice,
      parent: categoryId,
      userLimit: configEntry.limit ?? 0,
      permissionOverwrites:
        permissionOverwrites.length > 0 ? permissionOverwrites : undefined,
    });

    await member.voice.setChannel(tempVC);

    createMonitor.run({
      channelId: tempVC.id,
      parentId: joinedChannelId,
      userId: member.id,
      createdAt: new Date().toISOString(),
    });

    await tempVC.send({
      embeds: [createVCEmbed()],
      components: [createVCButtons()],
    });

    await workOnStreak(newState.channel, member);
  } catch (error) {
    console.error(error);
  }
};
