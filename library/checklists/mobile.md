---
title: Mobile app
summary: iPhone and Android apps.
order: 2
---

# Checklist: Mobile app

Check this project against the checklist below. Look at the real code and settings, and do not guess. Tell me which items are done, missing or do not apply, with the proof. Then fix what you can, starting with security, and list what I must do myself.

- [ ] **No secret keys in the app**: Secrets stay on your server. Anyone can unpack an app and read what is inside.
- [ ] **Store login tokens safely**: Tokens are in the iOS Keychain or Android Keystore, not plain storage.
- [ ] **Ask for permissions only when needed**: Each request appears when the feature is used, and the app still works if refused.
- [ ] **Handle no internet**: Airplane mode shows a clear message or saved data, never a blank screen.
- [ ] **Let people delete their account**: Deletion works inside the app. Both stores require it if you offer sign-up.
- [ ] **Privacy policy and data forms**: The policy is linked in the app, and the Apple and Google data forms match what you collect.
- [ ] **Test on real phones**: Checked on a small phone, a large phone, and at least one older device.
- [ ] **Respect notches and the keyboard**: Nothing is hidden behind the notch, the home bar or the open keyboard.
- [ ] **Support large text and screen readers**: Screens work with the largest font size, VoiceOver and TalkBack.
- [ ] **Back button and gestures work**: Android back and iOS swipe go where people expect.
- [ ] **Notifications people want**: You ask after showing the benefit, and tapping one opens the right screen.
- [ ] **Links open the app**: Shared links open the right screen, or the website if the app is not installed.
- [ ] **Crash reporting**: A test crash shows up in your dashboard with a readable stack trace.
- [ ] **Way to force an update**: You can tell very old versions to update when the server changes.
- [ ] **App icon and splash screen**: Both look sharp on iOS and Android, in light and dark mode.
- [ ] **Store page ready**: Name, description, screenshots, age rating and support link are filled in.
- [ ] **Beta test before release**: Real people tried it through TestFlight and Google Play testing.
- [ ] **Back up signing keys**: Signing keys are stored somewhere safe and are not in the code repository.
- [ ] **Give reviewers a login**: The review notes include a working demo account.
