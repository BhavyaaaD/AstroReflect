# 🌌 AstroReflect

AstroReflect is a **mobile journal app** that combines daily horoscopes with personal journaling.  
Users can view horoscopes for their zodiac sign, write daily reflections, and revisit past entries — all with offline support.  

---

## ✨ Features

- 🔮 **Daily Horoscope**: View horoscope for your selected zodiac sign  
- 📝 **Journal Entries**: Write and save reflections for each day  
- ♈ **Zodiac Toggle**: Switch between all zodiac signs (Aries → Pisces)  
- 📅 **Daily Tracking**: Automatically loads today’s horoscope and journal entry  
- 📦 **Offline Support**: Entries stored locally on device  
- 🏗 **Clean Architecture**: Modular + scalable folder structure  
- 🎨 **Modern UI**: Styled with consistency for smooth user experience  

---

## 📱 Screens

### 1. Home Screen
- Displays today’s date & horoscope for the chosen zodiac  
- Dropdown picker to select zodiac sign  
- “Write Journal” button to navigate to Journal screen  

### 2. Journal Screen
- Rich text input for today’s reflection  
- Save/Update entries per day  
- View previously saved journal entries  
- Clear button to reset current input  

### 3. Navigation
- Implemented with **React Navigation**  
- Smooth transitions between Home ↔ Journal  

---

## 🛠 Tech Stack

- **React Native (Expo)** → Mobile framework  
- **Expo Router / React Navigation** → Navigation  
- **AsyncStorage / SecureStore** → Local storage for offline access  
- **UI Kitten** → UI components  
- **Custom Context API** → State management for journal entries  
- **Clean Architecture** → Easy scaling, modular design  

