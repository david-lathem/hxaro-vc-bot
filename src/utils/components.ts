import {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
} from "discord.js";

export function createVCEmbed() {
  return new EmbedBuilder()
    .setDescription(
      `Dein privater Sprachkanal wurde erstellt.\nVerwalte deinen Kanal über das Bedienfeld unten.`
    )
    .setColor("Red");
}

export function createVCButtons() {
  return new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder()
      .setCustomId("change_vc_name")
      .setLabel("🔒 Namen ändern")
      .setStyle(ButtonStyle.Danger)
  );
}

export function createRenameVCModal() {
  const modal = new ModalBuilder()
    .setCustomId("rename_vc_modal")
    .setTitle("Namen ändern");

  const input = new TextInputBuilder()
    .setCustomId("new_vc_name")
    .setLabel("Neuer Kanalname")
    .setStyle(TextInputStyle.Short)
    .setPlaceholder("Gib den neuen Namen ein")
    .setRequired(true)
    .setMaxLength(50);

  const row = new ActionRowBuilder<TextInputBuilder>().addComponents(input);
  modal.addComponents(row);

  return modal;
}
