# Android-Only Setup & Cloud APK Build Guide (GitHub Actions)

You do **not** need Android Studio or a high-spec PC to compile the ClearCare Android Debug APK.

## Step 1: Push This Project to GitHub
1. Extract `ClearCare_Full_Project.zip`.
2. Create a new public or private repository on GitHub (e.g., `clear-care`).
3. Upload the entire extracted folder contents (including `.github/workflows/android-build.yml`, `02_Development/`, etc.) to the root of the `main` branch.

## Step 2: Run the Cloud APK Build
1. Open your repository on GitHub.
2. Click the **Actions** tab.
3. Select **Build Android Debug APK** from the left sidebar.
4. Click **Run workflow** -> **Run workflow**.
5. Wait ~3–5 minutes for the workflow to install Node.js, Java 17, Capacitor Android, and compile the `.apk` using Gradle.

## Step 3: Download Your APK
1. Once the workflow shows a green checkmark, scroll down to **Artifacts**.
2. Download `clearcare-debug-apk`.
3. Extract `app-debug.apk` and optionally store a backup copy inside `05_Android_Builds/`.
4. Transfer `app-debug.apk` to your Android phone and install it (enable *Install unknown apps* if prompted).
