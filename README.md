# StudyWithChom — Korean Learning Web Platform

🌐 **Live Site:** https://studywithchom.reus.id.vn/

An end-to-end Korean vocabulary, grammar, and classroom web platform built with AI-assisted coding workflows and deployed on Cloudflare Pages + Supabase.

## Key Features
- **Structured Curriculum Library:** 10 Seoul Korean textbooks (1A–5B), 102 lessons, ~5,000 vocabulary items.
- **Interactive Practice Modes:** Flashcards, pronunciation practice, matching, quizzes, Korean writing practice, grammar drills, and 60-second race game.
- **Teacher–Student Classroom Workflow:** Join-code class management, multi-format homework submission (text, images, PDF, DOCX, and **live in-browser audio recording up to 5 minutes**), teacher feedback/grading, and reusable assignment library.
- **Security & Reliability:** Private storage buckets with short-lived URLs, role-scoped database policies, and automated pre-release verification scripts.

## Tech Stack
- **Frontend:** Vanilla HTML5, CSS3, Modular JavaScript
- **Backend & Storage:** Supabase (PostgreSQL, Auth, Private Storage, RLS)
- **Hosting:** Cloudflare Pages & Workers

## Local Setup
1. Copy `config.example.js` to `config.js` and add your Supabase URL + public publishable key.
2. Serve the directory with any static web server (e.g., `npx serve .` or VS Code Live Server).
