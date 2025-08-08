import { Interaction } from "discord.js";
import { getMonitor } from "../../database/queries.js";
import { createRenameVCModal } from "../../utils/components.js";
import { handleInteractionError } from "../../utils/interaction.js";

export default async (interaction: Interaction) => {
  try {
    if (!interaction.isButton()) return;
    if (interaction.customId !== "change_vc_name") return;

    const channel = interaction.channel;

    if (!channel) return;

    const monitor = getMonitor.get({ channelId: channel.id });

    if (!monitor) throw new Error("Dieser Sprachkanal ist nicht registriert.");

    if (interaction.user.id !== monitor.userId)
      throw new Error("Nur der Ersteller dieses Kanals kann den Namen ändern.");

    await interaction.showModal(createRenameVCModal());
  } catch (error) {
    if (error instanceof Error) handleInteractionError(interaction, error);
  }
};
