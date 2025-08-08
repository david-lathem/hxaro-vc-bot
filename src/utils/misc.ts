import { GuildMember, VoiceBasedChannel } from "discord.js";
import { getMonitor, getUser, upsertUserStreak } from "../database/queries.js";

export const workOnStreak = async (
  channel: VoiceBasedChannel,
  member: GuildMember
) => {
  // Step 1: Check if this is a temporary VC from monitors
  const monitor = getMonitor.get({ channelId: channel.id });
  if (!monitor) return;

  // Step 2: Check streak claim (has to be 24h since last claim)
  const existingUser = getUser.get({ userId: member.id });

  const now = new Date();

  if (existingUser) {
    const lastClaimed = new Date(existingUser.lastClaimedAt);

    const hoursPassed =
      (now.getTime() - lastClaimed.getTime()) / (1000 * 60 * 60);

    console.log(hoursPassed);

    if (hoursPassed < 24) return;
  }

  // Step 3: Create or update the user streak
  upsertUserStreak.run({
    userId: member.id,
    lastClaimedAt: now.toISOString(),
  });

  // Step 4: Update nickname
  const memberNickname = member.displayName || member.user.username;

  // Split name on skull emoji and get base
  const baseName = memberNickname.split("🪐")[0].trim();

  const updatedStreak = existingUser ? existingUser.streak + 1 : 1;
  const newNickname = `${baseName} 🪐 ${updatedStreak}`;

  await member.setNickname(newNickname);
};
