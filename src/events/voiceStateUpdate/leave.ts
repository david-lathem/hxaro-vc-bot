import { VoiceState } from "discord.js";
import { deleteMonitor, getMonitor } from "../../database/queries.js";

export default async (oldState: VoiceState, newState: VoiceState) => {
  try {
    const oldChannel = oldState.channel;

    if (!oldChannel) return;

    if (oldChannel.members.size > 0) return;

    // Check if this VC is a tracked temporary channel
    const monitor = getMonitor.get({ channelId: oldChannel.id });

    if (!monitor) return;

    deleteMonitor.run({ channelId: oldChannel.id });
    await oldChannel.delete("Temporary VC is now empty");
  } catch (error) {
    console.error(error);
  }
};
