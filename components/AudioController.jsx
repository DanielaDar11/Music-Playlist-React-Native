import { Audio } from "expo-av";

const AudioController = {
  sound: null,
  currentFile: null,

  play: async function (file, onStatusUpdate) {
    if (this.sound) {
      if (this.currentFile === file) {
        await this.sound.playAsync();
        return this.sound;
      } else {
        await this.sound.stopAsync().catch(() => {});
        await this.sound.unloadAsync().catch(() => {});
        this.sound = null;
        this.currentFile = null;
      }
    }

    const { sound } = await Audio.Sound.createAsync(
      file,
      { shouldPlay: true },
      onStatusUpdate
    );

    this.sound = sound;
    this.currentFile = file;
    return sound;
  },

  pause: async function () {
    if (this.sound) await this.sound.pauseAsync().catch(() => {});
  },

  stop: async function () {
    if (this.sound) {
      await this.sound.stopAsync().catch(() => {});
      await this.sound.unloadAsync().catch(() => {});
      this.sound = null;
      this.currentFile = null;
    }
  },

  seekTo: async function (ms) {
    if (this.sound) await this.sound.setPositionAsync(ms).catch(() => {});
  },
};

export default AudioController;
