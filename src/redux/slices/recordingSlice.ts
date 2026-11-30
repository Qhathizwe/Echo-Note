
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { File } from "expo-file-system";

import {
  Recording,
  RecordingState,
} from "../../types/recordingTypes";

const STORAGE_KEY = "ECHONOTE_RECORDINGS";

const initialState: RecordingState = {
  recordings: [],
  loading: false,
};

// Load recordings from AsyncStorage
export const loadRecordings = createAsyncThunk(
  "recordings/load",
  async () => {
    const savedData = await AsyncStorage.getItem(STORAGE_KEY);

    if (savedData) {
      const recordings: Recording[] = JSON.parse(savedData);

      // Only return recordings whose audio files still exist
      return recordings.filter((recording) => {
        return new File(recording.uri).exists;
      });
    }

    return [];
  }
);

// Save recordings to AsyncStorage
export const saveRecordings = createAsyncThunk(
  "recordings/save",
  async (recordings: Recording[]) => {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(recordings)
    );

    return recordings;
  }
);

// Add a new recording
export const addRecording = createAsyncThunk(
  "recordings/add",
  async (recording: Recording, { getState }) => {
    const state = getState() as {
      recordings: RecordingState;
    };

    const updatedRecordings = [
      recording,
      ...state.recordings.recordings,
    ];

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRecordings)
    );

    return recording;
  }
);

// Rename a recording
export const renameRecording = createAsyncThunk(
  "recordings/rename",
  async (
    { id, name }: { id: string; name: string },
    { getState }
  ) => {
    const state = getState() as {
      recordings: RecordingState;
    };

    const updatedRecordings =
      state.recordings.recordings.map((recording) =>
        recording.id === id
          ? { ...recording, name }
          : recording
      );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRecordings)
    );

    return updatedRecordings;
  }
);

// Delete a recording and its audio file
export const deleteRecording = createAsyncThunk(
  "recordings/delete",
  async (id: string, { getState }) => {
    const state = getState() as {
      recordings: RecordingState;
    };

    const recording = state.recordings.recordings.find(
      (item) => item.id === id
    );

    if (recording) {
      const audioFile = new File(recording.uri);

      if (audioFile.exists) {
        audioFile.delete();
      }
    }

    const updatedRecordings =
      state.recordings.recordings.filter(
        (item) => item.id !== id
      );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRecordings)
    );

    return updatedRecordings;
  }
);

const recordingSlice = createSlice({
  name: "recordings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadRecordings.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadRecordings.fulfilled, (state, action) => {
        state.recordings = action.payload;
        state.loading = false;
      })
      .addCase(loadRecordings.rejected, (state) => {
        state.loading = false;
      })

      .addCase(addRecording.fulfilled, (state, action) => {
        state.recordings.unshift(action.payload);
      })

      .addCase(renameRecording.fulfilled, (state, action) => {
        state.recordings = action.payload;
      })

      .addCase(deleteRecording.fulfilled, (state, action) => {
        state.recordings = action.payload;
      });
  },
});

export default recordingSlice.reducer;
