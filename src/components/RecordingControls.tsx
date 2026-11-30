
import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import {
  useAudioRecorder,
  useAudioRecorderState,
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
} from "expo-audio";

import { useAppDispatch } from "../redux/hooks";
import { addRecording } from "../redux/slices/recordingSlice";
import { COLORS } from "../constants/colors";

export default function RecordingControls() {
  const dispatch = useAppDispatch();

  const recorder = useAudioRecorder({
    ...RecordingPresets.HIGH_QUALITY,
    directory: "document",
  });

  const recorderState = useAudioRecorderState(recorder);

  const [permissionGranted, setPermissionGranted] = useState(false);
  const [saving, setSaving] = useState(false);

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      seconds
    ).padStart(2, "0")}`;
  };

  const startRecording = async () => {
    try {
      const permission =
        await AudioModule.requestRecordingPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Please allow microphone access to record audio."
        );
        return;
      }

      setPermissionGranted(true);

      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });

      await recorder.prepareToRecordAsync();

      recorder.record();
    } catch (error) {
      console.log("Recording error:", error);

      Alert.alert("Error", "Could not start recording.");
    }
  };

  const stopRecording = async () => {
    try {
      setSaving(true);

      const duration = recorderState.durationMillis;

      await recorder.stop();

      const uri = recorder.uri;

      if (!uri) {
        throw new Error("Recording file was not created.");
      }

      const newRecording = {
        id: Date.now().toString(),
        name: `Voice Note ${new Date().toLocaleDateString()}`,
        uri: uri,
        duration: duration,
        createdAt: new Date().toISOString(),
      };

      await dispatch(addRecording(newRecording)).unwrap();

      Alert.alert("Saved!", "Your voice note has been saved.");

    } catch (error) {
      console.log("Saving error:", error);

      Alert.alert("Error", "Could not save your recording.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.recordingCircle}>
        <Text style={styles.microphone}>🎙️</Text>
      </View>

      <Text style={styles.timer}>
        {formatTime(recorderState.durationMillis)}
      </Text>

      <Text style={styles.status}>
        {recorderState.isRecording
          ? "Recording your voice..."
          : saving
          ? "Saving your recording..."
          : "Ready to record"}
      </Text>

      <TouchableOpacity
        style={[
          styles.recordButton,
          recorderState.isRecording && styles.stopButton,
        ]}
        disabled={saving}
        onPress={
          recorderState.isRecording
            ? stopRecording
            : startRecording
        }
      >
        <Text style={styles.buttonText}>
          {recorderState.isRecording
            ? "STOP RECORDING"
            : "START RECORDING"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    marginBottom: 25,
  },

  recordingCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  microphone: {
    fontSize: 38,
  },

  timer: {
    fontSize: 36,
    fontWeight: "bold",
    color: COLORS.dark,
  },

  status: {
    color: COLORS.text,
    marginTop: 8,
    marginBottom: 22,
  },

  recordButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 30,
    width: "100%",
    alignItems: "center",
  },

  stopButton: {
    backgroundColor: COLORS.red,
  },

  buttonText: {
    color: COLORS.white,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
