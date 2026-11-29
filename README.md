# JustGroww — Phase 1 MVP (React Native + Material Design 3)

Built with **Expo**, **Expo Router**, **React Native Paper v5 (Material Design 3)**, and **Zustand**, following every Phase 1 User App requirement (`#5`–`#11`, `#27`–`#30`) and Section 5 exclusions from the JustGroww MVP PRD v2.

## Quick Start (Run on Your Phone in 2 Minutes)

```bash
npm install
npx expo start
```

Scan the terminal QR code with **Expo Go** on Android or iOS.

## Build an Installable Android `.apk` (No Android Studio Needed)

`eas.json` is pre-configured with `"buildType": "apk"` on the `preview` profile.

```bash
npm install
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview
```

When Expo finishes compiling in the cloud, it gives you a direct download link and QR code to install the `.apk` on any Android device.

## Included Phase 1 Features
- **#5 Open OTP Sign-Up / Login**: Name, email, +91 mobile OTP, automatic `First + Last initial` public name formatting.
- **#6 Browse & Search**: Shops by city and category, plus People search by name.
- **#7 & #8 Shop Profile**: TrustScore v1 5-part breakdown, `Building score` state (< 5 verified feedbacks), AI tag chips, Call / Directions / WhatsApp actions, last-30-days feedback with `See older`.
- **#9 & #10 QR Scan → MCQs → Rating → Review**: Live camera QR scanner (`expo-camera`) + rotating token expiry guard + built-in demo scan triggers.
- **#11 Report & Block**: Report abuse modal and user blocking that hides blocked users across feeds and search.
- **#27–#29 Social & Profiles**: Following feed (no Like/Comment/Share per PRD Section 5), Follow/Unfollow, AI interest tags, and own-profile moderation statuses (`Pending`, `Posted`, `Not posted`) with a Moderator Post simulator.
- **#30 Notifications**: Activity list and 3 push notification toggle switches.
