// Background script for FreeGrammar+ extension
console.log("FREEGRAMMAR+ BACKGROUND: Script loaded");

// Available display modes
const MODES = ['default', 'unobtrusive'];
let currentModeIndex = 0;

// Inject content script into the current tab
async function injectScripts(tabId) {
  try {
    // Inject config first, then content script
    await chrome.scripting.executeScript({
      target: {tabId: tabId},
      files: ['config.js']
    });
    
    await chrome.scripting.executeScript({
      target: {tabId: tabId},
      files: ['content.js']
    });
    
    console.log(`FREEGRAMMAR+ BACKGROUND: Injected into tab ${tabId}`);
  } catch (error) {
    console.error(`FREEGRAMMAR+ BACKGROUND ERROR: ${error.message}`);
  }
}

// Initialize storage on installation
chrome.runtime.onInstalled.addListener(async () => {
  console.log("FREEGRAMMAR+ BACKGROUND: Extension installed");
  await chrome.storage.local.set({ displayMode: 'default' });
});

// When the extension icon is clicked, cycle through modes
chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.url.startsWith('chrome://') && !tab.url.startsWith('edge://')) {
    // Get current mode
    const result = await chrome.storage.local.get('displayMode');
    const currentMode = result.displayMode || 'default';
    currentModeIndex = MODES.indexOf(currentMode);
    
    // Cycle to next mode
    currentModeIndex = (currentModeIndex + 1) % MODES.length;
    const newMode = MODES[currentModeIndex];
    
    // Save new mode
    await chrome.storage.local.set({ displayMode: newMode });
    
    console.log(`FREEGRAMMAR+ BACKGROUND: Switched to ${newMode} mode`);
    
    // Notify content script of mode change
    try {
      await chrome.tabs.sendMessage(tab.id, {
        action: 'modeChanged',
        mode: newMode
      });
    } catch (error) {
      // If content script not loaded, inject it
      console.log(`FREEGRAMMAR+ BACKGROUND: Content script not found, injecting...`);
      await injectScripts(tab.id);
    }
  }
});

// When a tab is updated and fully loaded
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && 
      tab.url && 
      !tab.url.startsWith('chrome://') && 
      !tab.url.startsWith('edge://')) {
    console.log(`FREEGRAMMAR+ BACKGROUND: Tab ${tabId} loaded, injecting scripts`);
    injectScripts(tabId);
  }
}); 