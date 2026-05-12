# 📝 Notes App (React Native + Expo)

A simple and clean Notes Application built using **React Native (Expo SDK 55)** with modern UI, navigation, and theme support.

---

## 🚀 Features

### 📋 Notes Listing Screen

- Display notes using **FlatList**
- Each note includes:
  - Title
  - Content preview
  - Date

- Clickable note cards using **Pressable**
- **Search functionality** (filters notes in real-time)

---

### ✍️ Note Editor Screen

- Edit note title, content, and date
- **KeyboardAvoidingView** for better typing experience
- Header with **ImageBackground**
- **Back** and **Save** buttons

---

### 🎨 UI & UX

- Clean card-based layout
- Proper spacing and typography
- Responsive design for different screen sizes

---

### 🌗 Theme Support

- Automatic **Dark / Light mode** using:
  - `useColorScheme()`

- UI adapts dynamically to system theme

---

### 📱 Responsive Layout

- Uses `useWindowDimensions()` to adjust layout across:
  - Phones
  - Tablets

---

### ⚙️ State Management

- Simple global store for notes
- Notes update instantly after editing

---

## 🛠️ Tech Stack

- React Native
- Expo SDK 55
- Expo Router (file-based navigation)
- TypeScript
- React Hooks

---

## 📁 Project Structure

```
src/
 ├── app/
 │   ├── _layout.tsx     # Navigation (Stack)
 │   ├── index.tsx       # Notes List Screen
 │   └── editor.tsx      # Note Editor Screen
 │
 └── store/
     └── notesStore.ts   # Global notes storage
```

---

## ▶️ Getting Started

### 1. Install dependencies

```bash
npm install
```

---

### 2. Start the project

```bash
npx expo start
```

---

### 3. Run on device

- Scan QR using Expo Go (Android/iOS)
- Or run on emulator

---

## 📌 How It Works

- Notes are stored in a simple global store (`notesStore`)
- Clicking a note navigates to the editor screen
- Edited notes are saved and reflected immediately

---

## ⚠️ Limitations

- Data is **not persisted** (resets on app reload)
- No backend/database integration
- Basic state management (not scalable)

---

## 🔮 Future Improvements

- ➕ Add new note functionality
- 🗑 Delete notes
- 💾 Persist data using AsyncStorage
- ☁️ Backend integration (Firebase)
- ✨ Animations and transitions

---

## 👨‍💻 Author

**Ninad Shirsat**

---

## 📄 License

This project is for learning purposes.
