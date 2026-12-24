---
title: Browser extension
summary: Chrome, Edge and Firefox extensions.
order: 5
---

# Checklist: Browser extension

Check this project against the checklist below. Look at the real code and settings, and do not guess. Tell me which items are done, missing or do not apply, with the proof. Then fix what you can, starting with security, and list what I must do myself.

- [ ] **Ask for the fewest permissions**: Each permission is used, and site access covers only the sites you need.
- [ ] **Use Manifest V3**: The manifest says version 3, and no code is loaded from the internet.
- [ ] **No secret keys in the extension**: Secrets stay on your server. Anyone can read an extension's files.
- [ ] **Do not trust web pages**: Page content and messages are checked before use, and never inserted as raw HTML.
- [ ] **Do not break websites**: Your styles do not leak into the page, and popular sites still work.
- [ ] **Survive a sleeping background script**: State is saved to extension storage, not kept only in memory.
- [ ] **Test an update**: Updating from the previous version keeps the user's settings.
- [ ] **Test each browser**: Checked in Chrome, Edge and Firefox, if you support them.
- [ ] **Explain the first step**: After installing, people know where to click.
- [ ] **Privacy policy and data form**: The store's data form matches what the extension really does.
- [ ] **Store page ready**: Icon, screenshots, one clear purpose, and a reason for each permission.
