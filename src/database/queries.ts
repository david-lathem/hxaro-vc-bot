import { Monitor, QueryByChannelId, User } from "../utils/typings/types.js";
import db from "./index.js";

export const createMonitor = db.prepare<Monitor>(`
  INSERT INTO monitors (channelId, parentId, userId, createdAt)
  VALUES (@channelId, @parentId, @userId, @createdAt)
`);

export const getMonitor = db.prepare<QueryByChannelId, Monitor>(`
  SELECT * FROM monitors WHERE channelId = @channelId
`);

export const deleteMonitor = db.prepare<QueryByChannelId>(`
  DELETE FROM monitors WHERE channelId = @channelId
`);

export const upsertUserStreak = db.prepare<Omit<User, "streak">>(`
  INSERT INTO users (userId, streak, lastClaimedAt)
  VALUES (@userId, 1, @lastClaimedAt)
  ON CONFLICT(userId) DO UPDATE SET
    streak = users.streak + 1,
    lastClaimedAt = excluded.lastClaimedAt
`);

export const getUser = db.prepare<{ userId: string }, User>(`
  SELECT * FROM users WHERE userId = @userId
`);
