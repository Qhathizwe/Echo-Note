
import { useEffect, useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  Keyboard,
  ScrollView,
} from "react-native";

import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

import RecordingControls from "../src/components/RecordingControls";
import AudioPlayer from "../src/components/AudioPlayer";

import {
  loadRecordings,
  renameRecording,
  deleteRecording,
} from "../src/redux/slices/recordingSlice";

import {
  useAppDispatch,
  useAppSelector,
} from "../src/redux/hooks";

import { Recording } from "../src/types/recordingTypes";
import { COLORS } from "../src/constants/colors";

export default function HomeScreen() {
  const dispatch = useAppDispatch();

  const recordings = useAppSelector(
    (state) => state.recordings.recordings
  );

  const loading = useAppSelector(
    (state) => state.recordings.loading
  );

  const [search, setSearch] = useState("");
  const [selectedRecording, setSelectedRecording] =
    useState<Recording | null>(null);

  const [editingId, setEditingId] = useState<string | null>(
    null
  );

  const [newName, setNewName] = useState("");

  useEffect(() => {
    dispatch(loadRecordings());
  }, [dispatch]);

  const filteredRecordings = recordings.filter((recording) =>
    recording.name.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString();
  };

  const formatDuration = (milliseconds: number) => {
    const seconds = Math.floor(milliseconds / 1000);

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const startRename = (recording: Recording) => {
    setEditingId(recording.id);
    setNewName(recording.name);
  };

  const saveRename = async (id: string) => {
    if (!newName.trim()) {
      Alert.alert("Invalid name", "Please enter a name.");
      return;
    }

    try {
      await dispatch(
        renameRecording({
          id,
          name: newName.trim(),
        })
      ).unwrap();

      setEditingId(null);
      setNewName("");
      Keyboard.dismiss();

      if (selectedRecording?.id === id) {
        setSelectedRecording({
          ...selectedRecording,
          name: newName.trim(),
        });
      }
    } catch (error) {
      Alert.alert("Error", "Could not rename recording.");
    }
  };

  const confirmDelete = (recording: Recording) => {
    Alert.alert(
      "Delete recording",
      `Are you sure you want to delete "${recording.name}"?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            if (selectedRecording?.id === recording.id) {
              setSelectedRecording(null);
            }

            await dispatch(deleteRecording(recording.id));
          },
        },
      ]
    );
  };

  const renderRecording = ({
    item,
  }: {
    item: Recording;
  }) => {
    const isEditing = editingId === item.id;

    return (
      <View style={styles.recordingCard}>
        <View style={styles.recordingTop}>
          <View style={styles.audioIcon}>
            <Ionicons
              name="mic-outline"
              size={23}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.recordingInfo}>
            {isEditing ? (
              <TextInput
                style={styles.renameInput}
                value={newName}
                onChangeText={setNewName}
                autoFocus
                placeholder="Enter recording name"
                onSubmitEditing={() => saveRename(item.id)}
              />
            ) : (
              <Text style={styles.recordingName}>
                {item.name}
              </Text>
            )}

            <Text style={styles.recordingDate}>
              {formatDate(item.createdAt)}
            </Text>

            <Text style={styles.recordingDuration}>
              Duration: {formatDuration(item.duration)}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => confirmDelete(item)}
            style={styles.iconButton}
          >
            <Ionicons
              name="trash-outline"
              size={20}
              color={COLORS.red}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.cardActions}>
          {isEditing ? (
            <>
              <TouchableOpacity
                onPress={() => saveRename(item.id)}
                style={styles.saveButton}
              >
                <Text style={styles.actionText}>
                  Save name
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setEditingId(null)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TouchableOpacity
                onPress={() => {
                  setSelectedRecording(item);
                  Keyboard.dismiss();
                }}
                style={styles.playButton}
              >
                <Ionicons
                  name={
                    selectedRecording?.id === item.id
                      ? "headset-outline"
                      : "play"
                  }
                  size={16}
                  color={COLORS.white}
                />

                <Text style={styles.actionText}>
                  Play
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => startRename(item)}
                style={styles.renameButton}
              >
                <Ionicons
                  name="create-outline"
                  size={17}
                  color={COLORS.primary}
                />

                <Text style={styles.renameText}>
                  Rename
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>EchoNote 🎙️</Text>

            <Text style={styles.subtitle}>
              Your thoughts, your voice, your journal.
            </Text>
          </View>
        </View>

        <View style={styles.statsCard}>
          <View>
            <Text style={styles.statsLabel}>
              YOUR VOICE JOURNAL
            </Text>

            <Text style={styles.statsNumber}>
              {recordings.length}
            </Text>

            <Text style={styles.statsDescription}>
              Saved recordings
            </Text>
          </View>

          <Ionicons
            name="headset"
            size={55}
            color={COLORS.white}
          />
        </View>

        <Text style={styles.sectionTitle}>
          Create a voice note
        </Text>

        <RecordingControls />

        {selectedRecording && (
          <AudioPlayer
            recording={selectedRecording}
            onClose={() => setSelectedRecording(null)}
          />
        )}

        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>
            My recordings
          </Text>

          <Text style={styles.count}>
            {recordings.length} total
          </Text>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={21}
            color={COLORS.muted}
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search voice notes by name..."
            placeholderTextColor={COLORS.muted}
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearch("")}
            >
              <Ionicons
                name="close-circle"
                size={20}
                color={COLORS.muted}
              />
            </TouchableOpacity>
          )}
        </View>

        {loading ? (
          <Text style={styles.emptyText}>
            Loading recordings...
          </Text>
        ) : filteredRecordings.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="musical-notes-outline"
              size={50}
              color={COLORS.muted}
            />

            <Text style={styles.emptyTitle}>
              {search
                ? "No recordings found"
                : "No voice notes yet"}
            </Text>

            <Text style={styles.emptyText}>
              {search
                ? "Try searching with another name."
                : "Your recordings will appear here once you save them."}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredRecordings}
            renderItem={renderRecording}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        )}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>
            EchoNote
          </Text>

          <Text style={styles.footerText}>
            Your personal offline voice journal.
          </Text>

          <Text style={styles.footerText}>
            Made with React Native.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 40,
  },

  header: {
    marginBottom: 25,
  },

  logo: {
    fontSize: 29,
    fontWeight: "bold",
    color: COLORS.dark,
  },

  subtitle: {
    color: COLORS.text,
    fontSize: 13,
    marginTop: 6,
  },

  statsCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 22,
    padding: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },

  statsLabel: {
    color: "#E6E1FF",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  statsNumber: {
    fontSize: 38,
    color: COLORS.white,
    fontWeight: "bold",
    marginTop: 8,
  },

  statsDescription: {
    color: COLORS.white,
    fontSize: 13,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: COLORS.dark,
    marginBottom: 15,
  },

  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  count: {
    color: COLORS.text,
    fontSize: 12,
    marginBottom: 15,
  },

  searchContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 18,
    height: 52,
    gap: 10,
  },

  searchInput: {
    flex: 1,
    color: COLORS.dark,
    fontSize: 13,
  },

  recordingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 16,
    marginBottom: 14,
  },

  recordingTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  audioIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },

  recordingInfo: {
    flex: 1,
    marginLeft: 12,
  },

  recordingName: {
    color: COLORS.dark,
    fontWeight: "bold",
    fontSize: 14,
  },

  recordingDate: {
    color: COLORS.text,
    fontSize: 10,
    marginTop: 5,
  },

  recordingDuration: {
    color: COLORS.primary,
    fontSize: 11,
    marginTop: 4,
  },

  iconButton: {
    padding: 8,
  },

  cardActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 15,
  },

  playButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 9,
    paddingHorizontal: 17,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  actionText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "bold",
  },

  renameButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    padding: 8,
  },

  renameText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "bold",
  },

  renameInput: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.primary,
    paddingVertical: 5,
    color: COLORS.dark,
    fontSize: 13,
  },

  saveButton: {
    backgroundColor: COLORS.green,
    padding: 10,
    borderRadius: 18,
  },

  cancelButton: {
    padding: 10,
  },

  cancelText: {
    color: COLORS.text,
    fontSize: 12,
  },

  emptyContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 30,
    alignItems: "center",
  },

  emptyTitle: {
    color: COLORS.dark,
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 15,
  },

  emptyText: {
    color: COLORS.text,
    fontSize: 12,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 19,
  },

  footer: {
    alignItems: "center",
    marginTop: 35,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  footerTitle: {
    fontWeight: "bold",
    fontSize: 16,
    color: COLORS.primary,
  },

  footerText: {
    fontSize: 11,
    color: COLORS.text,
    marginTop: 5,
  },
});
