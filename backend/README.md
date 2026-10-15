# ☁️ Backend Architecture & Services

This directory manages all backend services, cloud functions, and authentication workflows for the **SELA Bible** mobile application.

---

## 📁 Directory Structure

```text
backend/
├── services/               # Supabase API clients, auth workflows, and synchronization
│   ├── authService.ts                 # Account creation, login, session management
│   ├── dailyDevotionService.ts        # Daily devotional retrieval and synchronization
│   ├── cloudDevotionalSyncService.ts  # Reading plan and user backup sync
│   ├── cloudSyncService.ts            # General cloud backup service
│   ├── supabaseSyncService.ts         # Real-time community prayer wall & circles
│   ├── supabaseConfig.ts              # Supabase credentials and offline fallback client
│   ├── firebaseConfig.ts              # Push notification cloud configuration
│   └── analyticsService.ts            # Anonymous usage metrics
├── functions/              # Cloud Functions / Supabase Edge Functions (Deno runtime)
│   └── daily-sync/index.ts            # Automated daily devotional & community sync function
├── types/                  # Database type contracts
│   └── database.types.ts              # Generated TypeScript interfaces for PostgreSQL schema
└── README.md
```

---

## 🔒 Authentication & RLS

- User authentication is powered by **Supabase Auth** (Email + Password and Anonymous Guest mode).
- All PostgreSQL tables enforce **Row Level Security (RLS)**.
- Offline-first resilience: if the device is offline or credentials are missing, services fallback gracefully to local MMKV storage.
