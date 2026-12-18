# ClearCare — Stage 1 Project Audit

## 1. Architecture Summary
- **Original Prototype (`01_Original/clear-care.html`)**: Preserved untouched as the baseline reference.
- **Modular Web App (`02_Development/www/`)**: Cleanly separated into `index.html`, `css/styles.css`, `js/app.js`, and `assets/logo.png` for Capacitor Android packaging.
- **Database Layer (`03_Database/`)**: PostgreSQL schema, Row Level Security (RLS) policies, and Tamil Nadu Government Hospital seed data ready for Supabase.
- **CI/CD Cloud Build (`.github/workflows/android-build.yml`)**: Automated GitHub Actions workflow to compile an Android Debug `.apk` without needing Android Studio locally.

## 2. Core Modules Verified
- Tamil Nadu Hospital Directory (Covai, Madurai, Chennai, Trichy)
- Patient Login, Walk-In Registration (₹500 visit deposit), and Staff Login
- Live Queue & Comfort Corner (Drinking Water, Wheelchair Assistance)
- Embedded **CareBite Express** food ordering mini-app with Picture-in-Picture live queue strip
- Medical Reports viewer & printable modal
- Post-Checkup Billing with automatic ₹500 deposit deduction & CMCHIS subsidy support
- Indoor GPS Floor Map & Turn-by-Turn Walk Simulation
- Staff Safety & Emergency GPS Monitor (Fall Alert & Restricted Breach simulations)
