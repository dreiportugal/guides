---
title: Desktop app
summary: Windows, macOS and Linux apps.
order: 3
---

# Checklist: Desktop app

Check this project against the checklist below. Look at the real code and settings, and do not guess. Tell me which items are done, missing or do not apply, with the proof. Then fix what you can, starting with security, and list what I must do myself.

- [ ] **Sign the app**: Windows and macOS builds are signed, and the macOS build is notarized.
- [ ] **Test a clean install**: It installs and opens on a computer that has never had your developer tools.
- [ ] **Test uninstall**: Uninstalling removes the app, and you decided what happens to user data.
- [ ] **Automatic updates**: An old version updates itself to the new one, and checks the update is signed.
- [ ] **No secret keys in the app**: Secrets stay on your server or in the system's credential store.
- [ ] **Lock down web content**: In Electron: context isolation and sandbox on, Node integration off for pages.
- [ ] **Save files in the right place**: Settings and data go in the system's app data folder, not the install folder.
- [ ] **Never lose work**: Closing or crashing mid-edit does not lose the user's changes.
- [ ] **Run without admin rights**: Everyday use never asks for an administrator password.
- [ ] **Keyboard shortcuts**: Copy, paste, undo, save and close use the usual keys on each system.
- [ ] **Remember the window**: Size and position come back, even after a monitor is unplugged.
- [ ] **Sharp on every screen**: Looks right at 100%, 150% and 200% scaling, and in dark mode.
- [ ] **Works offline**: It opens without internet and explains which features need it.
- [ ] **Reasonable speed and memory**: It opens in a few seconds and does not use the processor while idle.
- [ ] **Crash reports and logs**: Users can find the logs, and crashes reach you with their consent.
- [ ] **App icon in every size**: It looks sharp in the taskbar, dock, installer and file list.
- [ ] **Clear download page**: It states the supported systems and the version, and picks the right file.
