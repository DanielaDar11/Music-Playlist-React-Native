import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { useUser } from "../../../../context/UserContext";
import { SONGS } from "../../../../data/songs";
import {
  addFavoriteSong,
  addToHistory,
  getFavoriteSongs,
  removeFavoriteSong,
} from "../../../../services/db";

import AudioController from "../../../../components/AudioController";

import AlbumCover from "../../../../components/musicPlaylist/AlbumCover";
import Controls from "../../../../components/musicPlaylist/Controls";
import PlayerHeader from "../../../../components/musicPlaylist/PlayerHeader";
import ProgressBar from "../../../../components/musicPlaylist/ProgressBar";
import SongInfo from "../../../../components/musicPlaylist/SongInfo";

export default function Player() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useUser();
  const song = SONGS.find((s) => s.id === id);

  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  if (!song || !user) return null;

  useEffect(() => {
    const fetchFavoriteStatus = async () => {
      const favSongs = await getFavoriteSongs(user.id);
      setIsLiked(favSongs.some((s) => s.songId === song.id));
    };
    fetchFavoriteStatus();
  }, [user.id, song.id]);

  const toggleFavorite = useCallback(async () => {
    if (!user) return;
    if (isLiked) await removeFavoriteSong(user.id, song.id);
    else await addFavoriteSong(user.id, song.id);
    setIsLiked(!isLiked);
  }, [isLiked, song.id, user]);

  const togglePlay = async () => {
    if (!playing) {
      await addToHistory(user.id, song.id);
      await AudioController.play(song.file, (status) => {
        setPosition(status.positionMillis);
        setDuration(status.durationMillis || 0);
        if (status.didJustFinish) setPlaying(false);
      });
    } else {
      await AudioController.pause();
    }
    setPlaying(!playing);
  };

  const handleNext = () => {
    const idx = SONGS.findIndex((s) => s.id === song.id);
    router.replace(
      `/applications/playlist/${SONGS[(idx + 1) % SONGS.length].id}`
    );
  };

  const handlePrev = () => {
    const idx = SONGS.findIndex((s) => s.id === song.id);
    router.replace(
      `/applications/playlist/${
        SONGS[(idx - 1 + SONGS.length) % SONGS.length].id
      }`
    );
  };

  const seekTo = (ms) => AudioController.seekTo(ms);

  useEffect(() => {
    return () => {
      AudioController.stop();
    };
  }, []);

  return (
    <LinearGradient
      colors={["#3a0070ff", "#0e001dff"]}
      start={[0, 0]}
      end={[1, 1]}
      style={{ flex: 1, paddingTop: 5, paddingHorizontal: 20 }}
    >
      <PlayerHeader
        isLiked={isLiked}
        onBack={() => router.back()}
        onToggleLike={toggleFavorite}
      />
      <AlbumCover cover={song.cover} />
      <SongInfo title={song.title} artist={song.artist} album={song.album} />
      <ProgressBar position={position} duration={duration} onSeek={seekTo} />
      <Controls
        playing={playing}
        onPlayPause={togglePlay}
        onForward10={() => seekTo(Math.min(duration, position + 10000))}
        onBack10={() => seekTo(Math.max(0, position - 10000))}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </LinearGradient>
  );
}
