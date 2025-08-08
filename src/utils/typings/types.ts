import {
  ApplicationCommandOptionChoiceData,
  AutocompleteInteraction,
  ChatInputCommandInteraction,
  RESTPostAPIChatInputApplicationCommandsJSONBody,
} from "discord.js";

export interface extendedAPICommand
  extends RESTPostAPIChatInputApplicationCommandsJSONBody {
  permissionRequired?: bigint | Array<bigint>;
  guildOnly?: Boolean;
  autocomplete?(
    interaction: AutocompleteInteraction
  ): Promise<Array<ApplicationCommandOptionChoiceData | string>>;
  execute(interaction: ChatInputCommandInteraction): Promise<any>;
}

export interface VCConfig {
  [vcChannelId: string]: {
    name: string;
    limit: number | null;
    permissions?: string[]; // array of role IDs
  };
}

export type Monitor = {
  channelId: string;
  parentId: string;
  userId: string;
  createdAt: string;
};

export type User = {
  userId: string;
  streak: number;
  lastClaimedAt: string;
};

export type QueryByChannelId = {
  channelId: string;
};
