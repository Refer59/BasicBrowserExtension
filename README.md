# My First Edge Extension — Beginner Guide

## What's in this folder

```
my-first-extension/
├── manifest.json     ← the brain of your extension (required)
├── popup.html        ← the small UI that opens when you click the extension icon
├── popup.css         ← styles for the popup
├── popup.js          ← logic for the popup
├── background.js     ← runs silently in the background (service worker)
├── content.js        ← runs inside web pages
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

---

## How to install it in Edge (unpacked / developer mode)

1. Open Edge and go to: `edge://extensions`
2. Toggle **"Developer mode"** ON (top-right corner)
3. Click **"Load unpacked"**
4. Select the `BrowserActivity` folder
5. Your extension now appears in the toolbar — click its icon to open the popup

> Every time you edit a file, go back to `edge://extensions` and click the **refresh icon** on your extension card to reload it.

---

## Understanding the key files

### `manifest.json`
This is the only required file. It tells Edge:
- The name, version, and description of your extension
- Which files to use for the popup, background, and content scripts
- What **permissions** your extension needs (e.g., reading tabs, storage, etc.)

```json
"permissions": ["tabs", "storage", "activeTab"]
```

Add permissions only when you actually need them — Edge will show users what you're requesting.

---

### `popup.html` / `popup.js` / `popup.css`
This is the small window that opens when the user clicks your extension icon in the toolbar. It's just a regular HTML page — you write HTML, CSS, and JS like normal.

**Important rule:** You cannot use inline `<script>` tags or `onclick=""` attributes in extensions. All JS must be in separate `.js` files and loaded via `<script src="...">`.

---

### `background.js` (Service Worker)
Runs in the background without a visible UI. Use it to:
- React to browser events (tab changes, navigation, alarms)
- Store data with `chrome.storage`
- Communicate between the popup and content scripts

```js
// Example: listen for tab updates
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete") {
    console.log("Tab finished loading:", tab.url);
  }
});
```

---

### `content.js`
Injected into web pages that match the `matches` pattern in `manifest.json`. Use it to:
- Read or modify the DOM of the current page
- Extract data from a page
- Add UI elements on top of a page

```js
// Example: change background color of every page
document.body.style.backgroundColor = "lightyellow";
```

---

## Sending messages between scripts

The popup, background, and content scripts are isolated — they can't share variables directly. Use **message passing**:

```js
// From popup.js — send a message to the content script of the active tab
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  chrome.tabs.sendMessage(tabs[0].id, { action: "doSomething" });
});

// In content.js — receive the message
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "doSomething") {
    console.log("Got it!");
  }
});
```

---

## Useful permissions (add to `manifest.json` as needed)

| Permission     | What it unlocks                              |
|----------------|----------------------------------------------|
| `"tabs"`       | Read tab URLs, titles, and IDs               |
| `"activeTab"`  | Access the currently focused tab             |
| `"storage"`    | Save data with `chrome.storage.local`        |
| `"scripting"`  | Inject scripts into pages programmatically  |
| `"alarms"`     | Schedule recurring background tasks         |
| `"notifications"` | Show desktop notifications              |

---

## Making an icon (replacing the placeholder)

The `icons/` folder currently has minimal placeholder PNGs. Replace them with real images:
- Use any image editor (e.g., [Figma](https://figma.com), Paint, Photoshop)
- Export as PNG at exactly **16×16**, **48×48**, and **128×128** pixels

---

## Next steps to try

1. **Show the current tab's URL in the popup**
   - Add `"activeTab"` and `"tabs"` to permissions
   - In `popup.js`, call `chrome.tabs.query(...)` and display the URL

2. **Save a note with `chrome.storage`**
   - Add a text input and save button to `popup.html`
   - Use `chrome.storage.local.set({ note: value })` to persist data

3. **Highlight all links on a page**
   - In `content.js`, select all `<a>` tags and change their color

4. **Show a notification**
   - Add `"notifications"` to permissions
   - Call `chrome.notifications.create(...)` from `background.js`

---

## Official documentation and resources

- [Microsoft Edge Extension docs](https://learn.microsoft.com/en-us/microsoft-edge/extensions-chromium/) — the main reference
- [Chrome Extension docs (also works for Edge)](https://developer.chrome.com/docs/extensions/) — more detailed, same API
- [Manifest V3 overview](https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3) — explains the current extension format
- [chrome.* API reference](https://developer.chrome.com/docs/extensions/reference/api) — full list of all APIs
- [Content scripts guide](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts)
- [Message passing guide](https://developer.chrome.com/docs/extensions/develop/concepts/messaging)
- [Storage API](https://developer.chrome.com/docs/extensions/reference/api/storage)
- [Permissions list](https://developer.chrome.com/docs/extensions/reference/permissions-list)
- [Sample extensions (official)](https://github.com/GoogleChrome/chrome-extensions-samples) — great real-world examples

---

## Debugging tips

- Open the **popup devtools**: right-click the extension icon → "Inspect popup"
- Open the **background devtools**: go to `edge://extensions`, click "Inspect views: service worker"
- Open the **content script logs**: open DevTools on any page (F12) → Console tab
- If something breaks after editing, always reload the extension from `edge://extensions`
