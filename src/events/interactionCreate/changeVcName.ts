import { Interaction, ChannelType, MessageFlags } from "discord.js";
import { handleInteractionError } from "../../utils/interaction.js";

export default async (interaction: Interaction) => {
  try {
    if (!interaction.isModalSubmit()) return;

    if (interaction.customId !== "rename_vc_modal") return;

    const newName = interaction.fields.getTextInputValue("new_vc_name");

    const channel = interaction.channel;

    if (!channel || channel.type !== ChannelType.GuildVoice) return;

    await channel.setName(newName);

    await interaction.reply({
      content: `✅ Der Kanalname wurde zu **${newName}** geändert.`,
      flags: MessageFlags.Ephemeral,
    });
  } catch (error) {
    if (error instanceof Error) handleInteractionError(interaction, error);
  }
};
