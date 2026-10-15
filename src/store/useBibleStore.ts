import { create } from 'zustand';
import { persist, createJSONStorage, StateStorage } from 'zustand/middleware';
import { storage } from '../storage/storage';
import { syncPlannerProgressToSupabase, syncUserDataBackupToSupabase } from '../services/cloudDevotionalSyncService';

export type HighlightColor = 'gold' | 'sapphire' | 'emerald' | 'rose' | 'purple';
export type ThemeMode = 'light' | 'dark' | 'sepia';
export type ReadingFontFamily = 'auto' | 'mandali' | 'serif' | 'sans';
export type BibleTranslation = string;

export interface Bookmark {
  id: string;
  bookId: string;
  bookName: string;
  chapter: number;
  verse: number;
  text: string;
  createdAt: number;
}

export interface HighlightItem {
  verseKey: string; // `${bookId}:${chapter}:${verse}`
  bookId: string;
  bookName: string;
  chapter: number;
  verse: number;
  color: HighlightColor;
  text: string;
  createdAt: number;
}

export interface StudyNote {
  verseKey: string; // `${bookId}:${chapter}:${verse}`
  bookId: string;
  bookName: string;
  chapter: number;
  verse: number;
  verseText: string;
  content: string;
  updatedAt: number;
}

export interface HistoryItem {
  bookId: string;
  bookName: string;
  chapter: number;
  timestamp: number;
}

export interface DailyTimeLog {
  readingMinutes: number; // Bible reading time in mins
  prayerMinutes: number;  // Prayer time in mins
  quietMinutes: number;   // Quiet time in mins
}

export interface BibleState {
  // Navigation Location
  activeBookId: string;
  activeChapter: number;
  selectedVerseNumbers: number[];

  // Translation & Parallel Mode
  translation: string;
  selectedLanguage: string; // ISO 639-1 code (en, te, hi, ta, etc.)
  parallelMode: boolean;
  parallelTranslations: string[]; // 2-4 selected translations

  // Visual & Reading Customizations
  themeMode: ThemeMode;
  fontFamily: ReadingFontFamily;
  fontSize: 'sm' | 'md' | 'lg' | 'xl';
  lineSpacing: 'normal' | 'relaxed' | 'spacious';
  verseSpacing: 'compact' | 'normal' | 'spacious';
  showVerseNumbers: boolean;

  // Library & Personal Data
  bookmarks: Bookmark[];
  highlights: Record<string, HighlightItem>;
  notes: Record<string, StudyNote>;
  history: HistoryItem[];

  // Reading Plans & Daily Time Tracking
  enrolledPlanIds: string[];
  completedPlanDays: Record<string, number[]>;
  dailyStreak: number;
  rewardPoints: number;
  unlockedAchievements: string[];
  dailyTimeLogs: Record<string, DailyTimeLog>; // `${planId}:${dayNumber}` -> DailyTimeLog

  // Audio Player State
  isAudioPlaying: boolean;
  playbackSpeed: number;
  audioVerseIndex: number | null;

  // Actions
  setLocation: (bookId: string, chapter: number) => void;
  toggleVerseSelection: (verseNumber: number) => void;
  clearVerseSelection: () => void;

  setTranslation: (translation: string) => void;
  setSelectedLanguage: (langCode: string) => void;
  setParallelMode: (enabled: boolean) => void;
  setParallelTranslations: (translations: string[]) => void;
  toggleParallelTranslation: (translationId: string) => void;

  setThemeMode: (themeMode: ThemeMode) => void;
  setFontFamily: (fontFamily: ReadingFontFamily) => void;
  setFontSize: (fontSize: 'sm' | 'md' | 'lg' | 'xl') => void;
  setLineSpacing: (spacing: 'normal' | 'relaxed' | 'spacious') => void;
  setVerseSpacing: (spacing: 'compact' | 'normal' | 'spacious') => void;

  // Bookmark actions
  addBookmark: (bookmark: Omit<Bookmark, 'id' | 'createdAt'>) => void;
  removeBookmark: (id: string) => void;
  isBookmarked: (bookId: string, chapter: number, verse: number) => boolean;

  // Highlight actions
  setHighlight: (bookId: string, bookName: string, chapter: number, verse: number, text: string, color: HighlightColor) => void;
  removeHighlight: (verseKey: string) => void;

  // Note actions
  saveNote: (bookId: string, bookName: string, chapter: number, verse: number, verseText: string, content: string) => void;
  deleteNote: (verseKey: string) => void;

  // Reading Plan actions
  enrollPlan: (planId: string) => void;
  togglePlanDay: (planId: string, dayNumber: number) => void;
  setDailyTimeLog: (planId: string, dayNumber: number, log: Partial<DailyTimeLog>) => void;
  setDailyStreak: (streak: number) => void;
  addRewardPoints: (points: number) => void;
  setRewardPoints: (points: number) => void;
  recalculateStreak: () => void;

  // Audio actions
  setAudioPlaying: (playing: boolean) => void;
  setPlaybackSpeed: (speed: number) => void;
  setAudioVerseIndex: (index: number | null) => void;
}

const zustandStorage: StateStorage = {
  getItem: (name: string) => {
    const value = storage.getString(name);
    return value ?? null;
  },
  setItem: (name: string, value: string) => {
    storage.set(name, value);
  },
  removeItem: (name: string) => {
    storage.delete(name);
  },
};

export function calculateFaithStreak(completedDays: number[]): number {
  if (!completedDays || completedDays.length === 0) return 0;
  const set = new Set(completedDays);

  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const diff = now.getTime() - startOfYear.getTime();
  const currentDayOfYear = Math.min(365, Math.max(1, Math.floor(diff / (1000 * 60 * 60 * 24)) + 1));

  let anchorDay = -1;
  if (set.has(currentDayOfYear)) {
    anchorDay = currentDayOfYear;
  } else if (set.has(currentDayOfYear - 1)) {
    anchorDay = currentDayOfYear - 1;
  }

  if (anchorDay > 0) {
    let streak = 0;
    for (let d = anchorDay; d >= 1; d--) {
      if (set.has(d)) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  }

  const sorted = [...completedDays].sort((a, b) => a - b);
  const maxDay = sorted[sorted.length - 1];
  let streak = 0;
  for (let d = maxDay; d >= 1; d--) {
    if (set.has(d)) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export const useBibleStore = create<BibleState>()(
  persist(
    (set, get) => ({
      // Defaults
      activeBookId: 'JHN',
      activeChapter: 3,
      selectedVerseNumbers: [],

      translation: 'KJV',
      selectedLanguage: 'en',
      parallelMode: false,
      parallelTranslations: ['KJV', 'WEB', 'TEL_IRV'],

      themeMode: 'light',
      fontFamily: 'auto',
      fontSize: 'md',
      lineSpacing: 'relaxed',
      verseSpacing: 'normal',
      showVerseNumbers: true,

      bookmarks: [
        {
          id: 'bm-1',
          bookId: 'PSA',
          bookName: 'Psalms',
          chapter: 23,
          verse: 1,
          text: 'The LORD is my shepherd; I shall not want.',
          createdAt: Date.now() - 86400000,
        },
      ],
      highlights: {
        'JHN:3:16': {
          verseKey: 'JHN:3:16',
          bookId: 'JHN',
          bookName: 'John',
          chapter: 3,
          verse: 16,
          color: 'gold',
          text: 'For God so loved the world, that he gave his only begotten Son...',
          createdAt: Date.now() - 43200000,
        },
      },
      notes: {},
      history: [
        { bookId: 'JHN', bookName: 'John', chapter: 3, timestamp: Date.now() - 3600000 },
      ],

      enrolledPlanIds: ['one-year-bible-plan', 'gospels-30'],
      completedPlanDays: {
        'gospels-30': [1, 2],
      },
      dailyStreak: 0,
      rewardPoints: 100,
      unlockedAchievements: ['first_step'],
      dailyTimeLogs: {},

      isAudioPlaying: false,
      playbackSpeed: 1.0,
      audioVerseIndex: null,

      // Actions implementation
      setLocation: (bookId, chapter) => {
        const historyItem: HistoryItem = { bookId, bookName: bookId, chapter, timestamp: Date.now() };
        set((state) => ({
          activeBookId: bookId,
          activeChapter: chapter,
          selectedVerseNumbers: [],
          audioVerseIndex: null,
          history: [historyItem, ...state.history.filter((h) => !(h.bookId === bookId && h.chapter === chapter))].slice(0, 20),
        }));
      },

      toggleVerseSelection: (verseNumber) => {
        const current = get().selectedVerseNumbers;
        if (current.includes(verseNumber)) {
          set({ selectedVerseNumbers: current.filter((v) => v !== verseNumber) });
        } else {
          set({ selectedVerseNumbers: [...current, verseNumber].sort((a, b) => a - b) });
        }
      },

      clearVerseSelection: () => set({ selectedVerseNumbers: [] }),
      setParallelMode: (parallelMode) => set({ parallelMode }),

      setTranslation: (translation) => {
        let langCode = 'en';
        try {
          const { getLanguageCodeFromTranslation } = require('../data/multilingualDevotions');
          langCode = getLanguageCodeFromTranslation(translation);
        } catch {
          // fallback
        }
        set({ translation, selectedLanguage: langCode });
        try {
          const { useDevotionStore } = require('./useDevotionStore');
          const { useSpiritualStore } = require('./useSpiritualStore');
          useDevotionStore.getState().loadTodayDevotion(translation, langCode);
          useSpiritualStore.getState().refreshDailyScripture(translation, langCode);
        } catch (err) {
          console.warn('Error syncing devotion language:', err);
        }
      },

      setSelectedLanguage: (langCode) => {
        const normLang = (langCode || 'en').toLowerCase().trim();
        let primaryTrans = 'KJV';
        try {
          const { getPrimaryTranslationForLanguage } = require('../engine/translationCatalog');
          primaryTrans = getPrimaryTranslationForLanguage(normLang);
        } catch {
          primaryTrans = normLang === 'te' ? 'BSI_TEL' : normLang === 'hi' ? 'BSI_HIN' : 'KJV';
        }
        set({ selectedLanguage: normLang, translation: primaryTrans });
        try {
          const { useDevotionStore } = require('./useDevotionStore');
          const { useSpiritualStore } = require('./useSpiritualStore');
          useDevotionStore.getState().loadTodayDevotion(primaryTrans, normLang);
          useSpiritualStore.getState().refreshDailyScripture(primaryTrans, normLang);
        } catch (err) {
          console.warn('Error syncing devotion language:', err);
        }
      },
      setParallelTranslations: (parallelTranslations) => set({ parallelTranslations }),
      toggleParallelTranslation: (tId) => {
        const current = get().parallelTranslations;
        if (current.includes(tId)) {
          if (current.length > 1) {
            set({ parallelTranslations: current.filter((id) => id !== tId) });
          }
        } else {
          if (current.length < 4) {
            set({ parallelTranslations: [...current, tId] });
          }
        }
      },

      setThemeMode: (themeMode) => set({ themeMode }),
      setFontFamily: (fontFamily) => set({ fontFamily }),
      setFontSize: (fontSize) => set({ fontSize }),
      setLineSpacing: (lineSpacing) => set({ lineSpacing }),
      setVerseSpacing: (verseSpacing) => set({ verseSpacing }),

      addBookmark: (bm) => {
        const id = `bm-${Date.now()}`;
        const newBm: Bookmark = { ...bm, id, createdAt: Date.now() };
        set((state) => ({ bookmarks: [newBm, ...state.bookmarks] }));
      },

      removeBookmark: (id) => {
        set((state) => ({ bookmarks: state.bookmarks.filter((b) => b.id !== id) }));
      },

      isBookmarked: (bookId, chapter, verse) => {
        return get().bookmarks.some((b) => b.bookId === bookId && b.chapter === chapter && b.verse === verse);
      },

      setHighlight: (bookId, bookName, chapter, verse, text, color) => {
        const key = `${bookId}:${chapter}:${verse}`;
        set((state) => ({
          highlights: {
            ...state.highlights,
            [key]: {
              verseKey: key,
              bookId,
              bookName,
              chapter,
              verse,
              color,
              text,
              createdAt: Date.now(),
            },
          },
        }));
      },

      removeHighlight: (verseKey) => {
        set((state) => {
          const updated = { ...state.highlights };
          delete updated[verseKey];
          return { highlights: updated };
        });
      },

      saveNote: (bookId, bookName, chapter, verse, verseText, content) => {
        const key = `${bookId}:${chapter}:${verse}`;
        set((state) => ({
          notes: {
            ...state.notes,
            [key]: {
              verseKey: key,
              bookId,
              bookName,
              chapter,
              verse,
              verseText,
              content,
              updatedAt: Date.now(),
            },
          },
        }));
      },

      deleteNote: (verseKey) => {
        set((state) => {
          const updated = { ...state.notes };
          delete updated[verseKey];
          return { notes: updated };
        });
      },

      enrollPlan: (planId) => {
        set((state) => {
          if (state.enrolledPlanIds.includes(planId)) return state;
          return { enrolledPlanIds: [...state.enrolledPlanIds, planId] };
        });
      },

      togglePlanDay: (planId, dayNumber) => {
        set((state) => {
          const currentDays = state.completedPlanDays[planId] || [];
          const isDone = currentDays.includes(dayNumber);
          const updatedDays = isDone
            ? currentDays.filter((d) => d !== dayNumber)
            : [...currentDays, dayNumber].sort((a, b) => a - b);

          const updatedPlanDays = {
            ...state.completedPlanDays,
            [planId]: updatedDays,
          };

          const primaryDays = planId === 'one-year-bible-plan'
            ? updatedDays
            : (updatedPlanDays['one-year-bible-plan'] || updatedDays);

          const newStreak = calculateFaithStreak(primaryDays);
          const currentPoints = state.rewardPoints || 0;
          const newPoints = isDone
            ? Math.max(0, currentPoints - 100)
            : currentPoints + 100;

          // Asynchronous cloud sync to Supabase user_profiles
          syncPlannerProgressToSupabase(updatedPlanDays, state.dailyTimeLogs, newStreak);

          return {
            completedPlanDays: updatedPlanDays,
            dailyStreak: newStreak,
            rewardPoints: newPoints,
          };
        });
      },

      setDailyTimeLog: (planId, dayNumber, logUpdate) => {
        set((state) => {
          const key = `${planId}:${dayNumber}`;
          const current = state.dailyTimeLogs[key] || { readingMinutes: 15, prayerMinutes: 10, quietMinutes: 10 };
          const updatedLogs = {
            ...state.dailyTimeLogs,
            [key]: {
              ...current,
              ...logUpdate,
            },
          };

          // Asynchronous cloud sync to Supabase user_profiles
          syncPlannerProgressToSupabase(state.completedPlanDays, updatedLogs, state.dailyStreak);

          return {
            dailyTimeLogs: updatedLogs,
          };
        });
      },

      setDailyStreak: (dailyStreak) => set({ dailyStreak }),
      addRewardPoints: (points) => set((state) => ({ rewardPoints: Math.max(0, (state.rewardPoints || 0) + points) })),
      setRewardPoints: (rewardPoints) => set({ rewardPoints }),
      recalculateStreak: () => {
        set((state) => {
          const days = state.completedPlanDays['one-year-bible-plan'] || [];
          return { dailyStreak: calculateFaithStreak(days) };
        });
      },

      setAudioPlaying: (isAudioPlaying) => set({ isAudioPlaying }),
      setPlaybackSpeed: (playbackSpeed) => set({ playbackSpeed }),
      setAudioVerseIndex: (audioVerseIndex) => set({ audioVerseIndex }),
    }),
    {
      name: 'holy-bible-storage',
      storage: createJSONStorage(() => zustandStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          const days = state.completedPlanDays?.['one-year-bible-plan'] || [];
          if (days.length > 0) {
            state.dailyStreak = calculateFaithStreak(days);
          }
        }
      },
    }
  )
);
