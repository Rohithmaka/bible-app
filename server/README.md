# 🖥️ Server & Utility Scripts

This directory contains the SELA API server, maintenance scripts, and development utilities.

---

## 📁 Directory Structure

```text
server/
├── server.js               # Lightweight zero-dependency Node.js HTTP server
├── scripts/                # Data preparation and project automation scripts
│   ├── buildMultilingualDevotions.js     # Multilingual devotion aggregator
│   ├── generate_multilingual_devotions.js # Devotion generator script
│   └── reset-project.js                  # Clean starter script
└── README.md
```

---

## 🚀 Running the Server

Start the local micro API server:

```bash
node server/server.js
```

### Endpoints:
- `GET /health`: Health status & server timestamp.
- `GET /api/status`: Application status, version, and database integration status.
