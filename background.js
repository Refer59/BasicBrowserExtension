// Runs in the background as a service worker.
// Useful for listening to browser events like tab changes, messages, alarms, etc.

chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed.");
});
