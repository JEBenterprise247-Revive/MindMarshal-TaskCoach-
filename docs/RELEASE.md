## Release checklist (iOS + Android)

MindMarshal is built with Expo (EAS).

### 1) Verify local quality gates

```bash
npm install
npm run typecheck
npm run lint
npx expo-doctor
```

### 2) Set real app assets (required for store submission)

Before submission you must add production images:
- App icon
- Adaptive icon (Android)
- Splash screen

MindMarshal currently compiles and runs without these, but **store submission requires them**.

Recommended sizes:
- **iOS/Android icon**: 1024×1024 PNG
- **Android adaptive icon**: 1024×1024 foreground PNG + background color
- **Splash**: 2048×2048 PNG (or platform-optimized sizes)

This repo includes **SVG sources** you can hand to a designer or export to PNG:
- `assets/brand/jeb-enterprise-mark.svg`
- `assets/brand/mindmarshal-splash.svg`

### Official MindMarshal logo file
Before store submission, ensure the official logo file exists at:
- `src/assets/brand/mindmarshal-logo.png`

### 3) Configure store details

Update these placeholders before release:
- Support email in `PRIVACY_POLICY.md` and `TERMS.md`
- Bundle ID / package name in `app.json` if needed
- App name and version in `app.json`

### 4) Build with EAS

Install EAS CLI (once):

```bash
npm i -g eas-cli
```

Login:

```bash
eas login
```

Build:

```bash
eas build -p ios --profile production
eas build -p android --profile production
```

### 5) Submit

```bash
eas submit -p ios --profile production
eas submit -p android --profile production
```

### 6) Store compliance notes

- MindMarshal is a **wellness/productivity** app, not medical.
- Voice input is optional; permissions are justified in `app.json`.
- Focus notifications are local.

