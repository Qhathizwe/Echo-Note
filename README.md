<img src="https://socialify.git.ci/Qhathizwe/Echo-Note/image?language=1&name=1&owner=1&stargazers=1&theme=Auto" alt="Echo-Note" width="640" height="320" />
# 🎙️ EchoNote – Digital Voice Journal

**EchoNote** is a mobile voice journaling application developed with React Native and Expo. It allows users to record, save, organise, search, rename, and play back personal audio recordings directly from their mobile devices.

The application is designed to provide a simple and convenient way to capture thoughts, ideas, reminders, and important moments without having to type everything out.

EchoNote uses local device storage to preserve recording information and audio files, allowing users to access their saved voice notes offline.

---

## 📌 Table of Contents

1. Project Overview
2. Features
3. Technologies Used
4. Development Tools
5. Project Structure
6. Getting Started
7. Installation and Setup
8. Running the Application
9. How to Use EchoNote
10. Application Architecture
11. Data Storage
12. Permissions
13. Offline Functionality
14. Future Improvements
15. Author
16. APK Download

---

## 1. Project Overview

EchoNote was developed as a React Native mobile application using the Expo framework and TypeScript.

The purpose of this project is to create a digital voice journal that allows users to record and manage audio notes.

Users can create recordings, listen to saved recordings, rename them, search for specific recordings, and delete recordings they no longer need.

The application follows the four main CRUD operations:

| Operation | Description |
|---|---|
| Create | Record and save new audio notes. |
| Read | View and play saved recordings. |
| Update | Rename existing recordings. |
| Delete | Remove unwanted recordings. |

The application focuses on simplicity, usability, local data storage, and offline accessibility.

---

## 2. Features

### 🎤 Audio Recording
- Record audio using the device microphone.
- Start and stop audio recordings.
- Capture recording duration.
- Save audio files locally on the device.
- Automatically create a recording entry after recording.

### 🎧 Audio Playback
- Play saved audio recordings.
- Pause and resume playback.
- View playback progress.
- Display current playback time and total duration.
- Skip forward and backward through recordings.

### 📝 Voice Note Management
- View all saved recordings.
- Display recording names.
- Display recording dates and times.
- Display recording durations.
- Rename existing recordings.
- Delete recordings that are no longer required.

### 🔍 Search Functionality
- Search saved recordings by name.
- Filter recordings using a search input.
- Quickly locate previously saved voice notes.

### 💾 Local Storage
- Store recording information on the device.
- Preserve recordings after closing and reopening the application.
- Save audio files locally instead of depending on an online server.

### 📱 Offline Accessibility
- Access previously saved recordings without an internet connection.
- Record and manage voice notes locally, subject to device permissions and available storage.

---

## 3. Technologies Used

EchoNote was developed using the following technologies and libraries.

| Technology | Purpose |
|---|---|
| React Native | Building the mobile application interface. |
| Expo SDK 58 | Development environment and native functionality. |
| TypeScript | Type safety and improved code organisation. |
| Expo Router | File-based navigation and screen management. |
| Expo Audio | Audio recording and playback functionality. |
| Expo File System | Managing locally stored audio files. |
| Redux Toolkit | Managing application state using Redux slices. |
| React Redux | Connecting Redux state to React Native components. |
| AsyncStorage | Persisting recording information locally. |
| Expo Vector Icons | Providing icons throughout the application. |

### Development Environment

The project uses:

- Expo SDK: `~58.1.0`
- React Native: `0.88.1`
- React: `19.3.0`
- TypeScript: `~6.0.3`
- Expo Router: `~58.0.33`
- Expo Audio: `~58.0.12`
- Redux Toolkit: `^2.16.0`
- React Redux: `^9.3.1`

The dependency versions are defined in `package.json`.

---

## 4. Development Tools

The following tools are used during development:

- **Visual Studio Code:** Writing and managing application code.
- **Node.js and npm:** Installing packages and running development commands.
- **Expo CLI:** Starting and testing the Expo application.
- **Expo Go:** Testing the application on a physical mobile device.
- **Git and GitHub:** Version control and source code hosting.
- **Android device or emulator:** Testing Android application functionality.

---

## 5. Project Structure

The project uses Expo Router for file-based navigation and separates application screens from reusable components, state management, and supporting resources.

The main folders include:

```text
Echo-Note/
│
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   └── index.tsx
│   │
│   ├── components/
│   │   ├── RecordingControls.tsx
│   │   └── AudioPlayer.tsx
│   │
│   ├── redux/
│   │   ├── store.ts
│   │   ├── hooks.ts
│   │   └── slices/
│   │       └── recordingSlice.ts
│   │
│   ├── constants/
│   │   └── colors.ts
│   │
│   └── types/
│       └── recordingTypes.ts
│
├── assets/
│   └── images/
│
├── app.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

**Note:** The structure above describes the main application files. If your local project contains additional folders or files, keep them as part of the project.

### Folder Responsibilities

**src/app/**
- Contains application screens and Expo Router navigation files.
- `_layout.tsx` provides the application layout and Redux Provider.
- `index.tsx` contains the main EchoNote screen.

**src/components/**
- Contains reusable interface components.
- `RecordingControls.tsx` handles audio recording controls.
- `AudioPlayer.tsx` handles playback functionality.

**src/redux/**
- Contains Redux state management.
- `store.ts` configures the Redux store.
- `hooks.ts` provides typed Redux hooks.
- `slices/recordingSlice.ts` manages recording-related actions and state.

**src/constants/**
- Contains reusable application constants, including interface colours.

**src/types/**
- Contains TypeScript interfaces and type definitions used throughout the application.

**assets/**
- Contains application images, icons, and other visual resources.

---

## 6. Getting Started

To work with EchoNote, you need to have the following installed:

1. Node.js (LTS version recommended).
2. npm, which is included with Node.js.
3. Visual Studio Code or another code editor.
4. Expo Go on your Android or iOS device, or an appropriate emulator.

You can download Node.js from:

https://nodejs.org/

You can download Visual Studio Code from:

https://code.visualstudio.com/

---

## 7. Installation and Setup

Follow these instructions if you want to clone the repository and run EchoNote on your computer.

### Step 1: Clone the repository

Open your terminal or command prompt and run:

```bash
git clone https://github.com/Qhathizwe/Echo-Note.git
```

### Step 2: Open the project folder

```bash
cd Echo-Note
```

Open the project in Visual Studio Code:

```bash
code .
```

### Step 3: Install dependencies

Install all required packages using:

```bash
npm install
```

This command reads `package.json` and installs the dependencies required by the application.

### Step 4: Check the Expo environment

Run:

```bash
npx expo install --check
```

This checks whether the installed Expo dependencies are compatible with the project's Expo SDK.

### Step 5: Start the application

Run:

```bash
npx expo start -c
```

The `-c` option clears the Metro bundler cache before starting the development server.

### Step 6: Open the application

Once Expo starts:

1. Open Expo Go on your mobile device.
2. Make sure your computer and phone are connected to the same Wi-Fi network.
3. Scan the QR code displayed in the terminal or browser.
4. Wait for the application to load.

You should now be able to test EchoNote on your mobile device.

---

## 8. Running the Application

The following commands are available:

| Command | Description |
|---|---|
| `npm start` | Starts the Expo development server. |
| `npx expo start -c` | Starts Expo and clears the cache. |
| `npm run android` | Opens the application on an Android emulator. |
| `npm run ios` | Opens the application on an iOS simulator (macOS required). |
| `npm run web` | Starts the web version where supported. |
| `npm run lint` | Runs the project's Expo lint command. |

---

## 9. How to Use EchoNote

### Recording a Voice Note

1. Open EchoNote.
2. Allow microphone access when requested.
3. Locate the recording controls.
4. Start recording.
5. Speak into your device microphone.
6. Stop recording when finished.
7. The recording is saved and added to your recordings list.

### Playing a Recording

1. Find the recording you want to listen to.
2. Select the recording.
3. Use the playback controls to play or pause.
4. Follow the progress indicator to see how much of the recording has played.
5. Use the forward and backward controls to navigate through the audio.

### Renaming a Recording

1. Find the recording you want to rename.
2. Select its rename option.
3. Enter the new recording name.
4. Save your changes.

### Searching for a Recording

1. Locate the search field.
2. Enter the name or part of the name of the recording.
3. The recordings list filters to show matching results.

### Deleting a Recording

1. Find the recording you want to remove.
2. Select the delete option.
3. Confirm the deletion if prompted.
4. The recording and its associated local audio file are removed.

---

## 10. Application Architecture

EchoNote uses a simple component-based architecture with Redux Toolkit for state management.

### Frontend

The interface is built using React Native components and TypeScript.

Reusable components are separated from the main application screen to make the code easier to maintain.

### State Management

Redux Toolkit manages the application's recording state.

The recording slice is responsible for operations such as:

- Loading saved recordings.
- Adding new recordings.
- Renaming recordings.
- Deleting recordings.
- Updating the recordings list.

React Redux connects the application components to the Redux store.

### Audio Functionality

Expo Audio provides the functionality needed to record and play audio.

The application uses the device microphone to capture recordings and the audio player to play saved files.

### Data Persistence

AsyncStorage is used to persist recording information, while Expo File System is used to manage audio files stored on the device.

---

## 11. Data Storage

EchoNote uses local storage instead of a remote database.

Recording information includes:

| Field | Description |
|---|---|
| `id` | Unique identifier for each recording. |
| `name` | Name of the voice note. |
| `uri` | Local location of the audio file. |
| `duration` | Length of the recording. |
| `createdAt` | Date and time the recording was created. |

The recording information is stored using AsyncStorage.

The actual audio files are stored separately on the device using Expo File System.

This separation allows the application to manage recording details and audio files independently.

**Important:** Since recordings are stored locally, uninstalling the application, clearing its data, or losing the device may result in losing recordings. Users should keep backups of important audio files.

---

## 12. Permissions

EchoNote requires microphone permission to record audio.

When the application requests microphone access, the user must grant permission before recording.

The application uses Expo Audio to access the device's audio recording functionality.

The Expo configuration is maintained in `app.json`.

---

## 13. Offline Functionality

EchoNote is designed to work without requiring a constant internet connection.

Since recordings and their associated information are stored locally:

- Users can access previously saved voice notes offline.
- Users can play saved recordings offline.
- Users can rename saved recordings offline.
- Users can delete saved recordings offline.
- Users can create new recordings offline, provided microphone permission is granted and sufficient device storage is available.

An internet connection is only needed for development activities such as installing dependencies and connecting to the development server.

---

## 14. Future Improvements

Possible improvements for future versions include:

- Cloud backup and synchronisation.
- User authentication and personal accounts.
- Recording categories and folders.
- Audio file sharing.
- Exporting recordings.
- Custom recording names before saving.
- Sorting recordings by date or name.
- Dark mode.
- Additional audio playback speeds.
- Recording quality settings.
- Storage management and recording statistics.

These features can be introduced in future updates.

---

## 15. Author

**Developed by: Scelo Mike Phoswa**

Junior Full-Stack Developer | IT Technician | Systems Development

**GitHub:**  
https://github.com/Qhathizwe

**Project Repository:**  
https://github.com/Qhathizwe/Echo-Note

EchoNote was developed as a practical mobile application project to demonstrate React Native development, TypeScript, audio recording, local storage, Redux state management, and CRUD functionality.

---

## 16. APK Download

**Android APK:** Not available yet.

The installable Android APK will be added here once the application has been built and tested.

```text
APK Download: Coming Soon
```

---

## License

This project is licensed under the MIT License. See the `LICENSE` file for more information.

---

**EchoNote – Capture your thoughts. Keep your moments. Listen anytime.**
