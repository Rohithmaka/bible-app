# 🗄️ Database Architecture & Migrations

This directory contains all PostgreSQL database schemas, table definitions, Row-Level Security (RLS) policies, and SQL migrations for the **SELA Bible** backend powered by Supabase.

---

## 📁 Directory Structure

```text
database/
├── schemas/
│   └── supabase_schema.sql                      # Master production schema definition
├── migrations/
│   └── supabase_daily_devotions_migration.sql   # Idempotent migration for 365-day devotions table & RLS
├── supabase_schema.sql                          # Direct schema access
└── supabase_daily_devotions_migration.sql       # Direct migration access
```

---

## 📊 Core Tables

1. **`user_profiles`**: User account details, streak count, completed reading days, and sync timestamps.
2. **`daily_devotions`**: Curated devotions featuring date, title, scripture passage, commentary, reflection, prayer, and action.
3. **`community_prayers`**: Global prayer wall requests, prayer counts, and standing partner numbers.
4. **`prayer_circles`**: Private prayer circles with invite codes.
5. **`reminders`**: User rhythm alarms and daily prayer schedule backups.

---

## 🚀 How to Apply Migrations

1. Open your [Supabase Dashboard](https://supabase.com/dashboard).
2. Navigate to **SQL Editor**.
3. Copy the contents of `database/schemas/supabase_schema.sql` (for full setup) or `database/migrations/supabase_daily_devotions_migration.sql` (for devotions update).
4. Click **Run**. All statements are fully idempotent with `IF NOT EXISTS` guards.
