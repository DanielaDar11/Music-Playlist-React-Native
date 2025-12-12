import { Audio } from "expo-av";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { useUser } from "../../../../../context/UserContext";
import { SONGS } from "../../../../../data/songs";
import {
  addFavoriteSong,
  addToHistory,
  getFavoriteSongs,
  removeFavoriteSong,
} from "../../../../../services/db";

import AlbumCover from "../../../../../components/musicPlaylist/AlbumCover";
import Controls from "../../../../../components/musicPlaylist/Controls";
import PlayerHeader from "../../../../../components/musicPlaylist/PlayerHeader";
import ProgressBar from "../../../../../components/musicPlaylist/ProgressBar";
import SongInfo from "../../../../../components/musicPlaylist/SongInfo";

export default function Player() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useUser();

  const song = SONGS.find((s) => s.id === id);

  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const soundRef = useRef(null);

  if (!song || !user) return null;

  //verific daca e la favorite
  useEffect(() => {
    const fetchFavoriteStatus = async () => {
      const favSongs = await getFavoriteSongs(user.id);
      setIsLiked(favSongs.some((s) => s.songId === song.id));
    };
    fetchFavoriteStatus();
  }, [user.id, song.id]);

  // Audio
  useEffect(() => {
    const loadSound = async () => {
      const { sound } = await Audio.Sound.createAsync(
        song.file,
        { shouldPlay: false },
        (status) => {
          if (!status.isLoaded) return;

          setPosition(status.positionMillis);
          setDuration(status.durationMillis || 0);

          if (status.didJustFinish) setPlaying(false);
        }
      );
      soundRef.current = sound;
    };

    loadSound();
    return () => soundRef.current?.unloadAsync();
  }, [song]);

  // adaugare/stergere din favorite
  const toggleFavorite = useCallback(async () => {
    if (!user) return;

    if (isLiked) {
      await removeFavoriteSong(user.id, song.id);
    } else {
      await addFavoriteSong(user.id, song.id);
    }

    setIsLiked(!isLiked);
  }, [isLiked, song.id, user.id]);

  // play/pause
  const togglePlay = async () => {
    if (!soundRef.current) return;

    if (!playing) {
      // adaug in history
      await addToHistory(user.id, song.id);
    }

    await (playing
      ? soundRef.current.pauseAsync()
      : soundRef.current.playAsync());
    setPlaying(!playing);
  };

  const handleNext = () => {
    const idx = SONGS.findIndex((s) => s.id === song.id);
    router.replace(
      `/applications/albums/song/${SONGS[(idx + 1) % SONGS.length].id}`
    );
  };

  const handlePrev = () => {
    const idx = SONGS.findIndex((s) => s.id === song.id);
    router.replace(
      `/applications/albums/song/${
        SONGS[(idx - 1 + SONGS.length) % SONGS.length].id
      }`
    );
  };

  const seekTo = (ms) => soundRef.current?.setPositionAsync(ms);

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
