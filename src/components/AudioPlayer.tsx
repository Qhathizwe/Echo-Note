
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import {
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";

import { Recording } from "../types/recordingTypes";
import { COLORS } from "../constants/colors";

interface Props {
  recording: Recording;
  onClose: () => void;
}

export default function AudioPlayer({
  recording,
  onClose,
}: Props) {
  const player = useAudioPlayer(recording.uri);

  const status = useAudioPlayerStatus(player);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const duration = status.duration || recording.duration / 1000;

  const progress =
    duration > 0
      ? Math.min(status.currentTime / duration, 1)
      : 0;

  const movePlayback = (seconds: number) => {
    const newPosition = Math.max(
      0,
      Math.min(status.currentTime + seconds, duration)
    );

    player.seekTo(newPosition);
  };

  const togglePlayback = () => {
    if (status.playing) {
      player.pause();
    } else {
      if (status.currentTime >= duration && duration > 0) {
        player.seekTo(0);
      }

      player.play();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Now Playing</Text>

        <TouchableOpacity onPress={onClose}>
          <Text style={styles.close}>✕</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.recordingName}>
        {recording.name}
      </Text>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress * 100}%` },
          ]}
        />
      </View>

      <View style={styles.timeContainer}>
        <Text style={styles.time}>
          {formatTime(status.currentTime)}
        </Text>

        <Text style={styles.time}>
          {formatTime(duration)}
        </Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          onPress={() => movePlayback(-10)}
          style={styles.smallButton}
        >
          <Text style={styles.controlText}>-10</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={togglePlayback}
          style={styles.playButton}
        >
          <Text style={styles.playIcon}>
            {status.playing ? "Ⅱ" : "▶"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => movePlayback(10)}
          style={styles.smallButton}
        >
          <Text style={styles.controlText}>+10</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: COLORS.primary,
    fontWeight: "bold",
    fontSize: 16,
  },

  close: {
    color: COLORS.dark,
    fontSize: 22,
    padding: 5,
  },

  recordingName: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.dark,
    marginVertical: 20,
  },

  progressBackground: {
    height: 7,
    backgroundColor: "#D6D0F4",
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    height: 7,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
  },

  timeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  time: {
    color: COLORS.text,
    fontSize: 12,
  },

  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 35,
    marginTop: 20,
  },

  smallButton: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
  },

  controlText: {
    color: COLORS.primary,
    fontWeight: "bold",
  },

  playButton: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  playIcon: {
    color: COLORS.white,
    fontSize: 25,
  },
});
