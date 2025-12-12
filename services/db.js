import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("musicApp.db");

export const initDB = () => {
  db.execSync(`
   CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE,
        password TEXT
      );
  `);

  db.execSync(`
   CREATE TABLE IF NOT EXISTS favorites (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER,
  songId TEXT,
  FOREIGN KEY(userId) REFERENCES users(id)
    );
  `);
  db.execSync(`
  CREATE TABLE IF NOT EXISTS history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER,
  songId TEXT,
  playedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(userId) REFERENCES users(id)
    );
  `);
  db.execSync(`
   CREATE TABLE IF NOT EXISTS favoritesAlbums (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER,
  albumId TEXT,
  FOREIGN KEY(userId) REFERENCES users(id)
    );
  `);
  db.execSync(`
   CREATE TABLE IF NOT EXISTS favoritesArtist (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER,
  artistId TEXT,
  FOREIGN KEY(userId) REFERENCES users(id)
    );
`);
};
//inregistrare utilizator
export const registerUser = (email, password) => {
  const result = db.runSync(
    "INSERT INTO users (email, password) VALUES (?, ?);",
    [email, password]
  );
  return result.lastInsertRowId;
};

// preia user dupa email
export const getUserByEmail = (email) => {
  const result = db.getFirstSync("SELECT * FROM users WHERE email = ?;", [
    email,
  ]);
  return result;
};
// adauga  o melodie la favorite
export const addFavoriteSong = (userId, songId) => {
  db.runSync("INSERT INTO favorites (userId, songId) VALUES (?, ?);", [
    userId,
    songId,
  ]);
};
//adauga in istoric
export const addToHistory = (userId, songId) => {
  db.runSync(
    "INSERT INTO history (userId, songId, playedAt) VALUES (?, ?, CURRENT_TIMESTAMP);",
    [userId, songId]
  );
};
//preia datale din history
export const getHistory = (userId, songId) => {
  return db.getAllSync(
    "SELECT * FROM history WHERE userId = ? ORDER BY playedAt DESC;",
    [userId]
  );
};
// sterge o melodie din favorite
export const removeFavoriteSong = (userId, songId) => {
  db.runSync("DELETE FROM favorites WHERE userId = ? AND songId = ?;", [
    userId,
    songId,
  ]);
};

// toate melodiile favorite
export const getFavoriteSongs = (userId) => {
  return db.getAllSync("SELECT * FROM favorites WHERE userId = ?;", [userId]);
};
//adauga album favorit
export const addFavoriteAlbum = (userId, albumId) => {
  db.runSync("INSERT INTO favoritesAlbums (userId, albumId) VALUES (?, ?);", [
    userId,
    albumId,
  ]);
};

// sterge album
export const removeFavoriteAlbum = (userId, albumId) => {
  db.runSync("DELETE FROM favoritesAlbums WHERE userId = ? AND albumId = ?;", [
    userId,
    albumId,
  ]);
};

// toate albumele
export const getFavoriteAlbums = (userId) => {
  return db.getAllSync("SELECT * FROM favoritesAlbums WHERE userId = ?;", [
    userId,
  ]);
};
//adaug arttist
export const addFavoriteArtist = (userId, artistId) => {
  db.runSync("INSERT INTO favoritesArtist (userId, artistId) VALUES (?, ?);", [
    userId,
    artistId,
  ]);
};

//stergere artist
export const removeFavoriteArtist = (userId, artistId) => {
  db.runSync("DELETE FROM favoritesArtist WHERE userId = ? AND artistId = ?;", [
    userId,
    artistId,
  ]);
};

// toti artistii
export const getFavoriteArtists = (userId) => {
  return db.getAllSync("SELECT * FROM favoritesArtist WHERE userId = ?;", [
    userId,
  ]);
};

export default db;
