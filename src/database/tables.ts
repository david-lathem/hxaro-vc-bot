import db from "./index.js";

db.exec(`
  CREATE TABLE IF NOT EXISTS monitors (
    channelId TEXT NOT NULL PRIMARY KEY,
    parentId TEXT NOT NULL,
    userId TEXT NOT NULL,
    createdAt TEXT NOT NULL
  );
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    userId TEXT NOT NULL PRIMARY KEY,
    streak INTEGER NOT NULL,
    lastClaimedAt TEXT NOT NULL
  );
`);
