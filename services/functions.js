import { SONGS } from "../data/songs";

export function getSongCount(artistId) {
  return SONGS.filter((song) => song.artistId === artistId).length;
}
