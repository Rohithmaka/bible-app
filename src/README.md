# 📱 Frontend Architecture & Components

This directory contains the user interface, navigation, screens, and state management for the **SELA Bible** mobile application built with **React Native**, **Expo Router**, and **TailwindCSS (NativeWind)**.

---

## 📁 Directory Structure

```text
frontend/ (src/)
├── app/                    # Expo Router file-based routing and navigation
│   ├── (tabs)/             # Main bottom navigation tabs (Daily, Bible, Planner, Community, Settings)
│   ├── _layout.tsx         # Root app layout, providers, splash screen, font loading
│   ├── daily-devotion.tsx  # Full devotion viewer with prayer prompt & reflection
│   ├── morning-journey.tsx # Morning sacred rhythm
│   ├── evening-journey.tsx # Evening sacred rhythm
│   └── memory-practice.tsx # Scripture memory practice
├── components/             # Reusable UI widgets, modals, and design components
│   ├── AppLoadingSplash.tsx # Native branding splash screen
│   ├── DevotionCard.tsx    # Daily devotion card
│   ├── ScriptureReader.tsx # Bilingual side-by-side Bible reader
│   └── ...
├── constants/              # Theme palette, spacing, typography, and Bible translations
├── engine/                 # Core Bible translation parser and multilingual indexing engine
├── storage/                # MMKV ultra-fast offline persistence
├── store/                  # Zustand state stores (useBibleStore, useDevotionStore, etc.)
└── global.css              # TailwindCSS / NativeWind stylesheet
```
