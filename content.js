// FreeGrammar+ - Content Script
(function() {
  // Check if already initialized to prevent duplicates
  if (window.freeGrammarExtension) {
    console.log("FreeGrammar+ already initialized on this page");
    return;
  }
  
  // Set flag to prevent multiple initializations
  window.freeGrammarExtension = true;
  
  console.log("FREEGRAMMAR+: STARTING TO LOAD");
  
  // Current display mode
  let currentMode = 'default';
  
  // Create "correct" button
  const correctButton = document.createElement('div');
  correctButton.className = 'freegrammar-button';
  correctButton.textContent = 'correct';
  correctButton.style.position = 'absolute';
  correctButton.style.zIndex = '2147483647';
  correctButton.style.backgroundColor = '#4a5568';
  correctButton.style.color = 'white';
  correctButton.style.padding = '4px 8px';
  correctButton.style.fontSize = '11px';
  correctButton.style.fontFamily = 'system-ui, -apple-system, sans-serif';
  correctButton.style.borderRadius = '4px';
  correctButton.style.cursor = 'pointer';
  correctButton.style.userSelect = 'none';
  correctButton.style.display = 'none';
  correctButton.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';
  correctButton.style.fontWeight = '500';
  
  // Create popup element
  const aiPopup = document.createElement('div');
  aiPopup.className = 'freegrammar-popup';
  aiPopup.style.position = 'absolute';
  aiPopup.style.zIndex = '2147483646';
  aiPopup.style.borderRadius = '8px';
  aiPopup.style.padding = '12px';
  aiPopup.style.width = '300px';
  aiPopup.style.maxHeight = '250px';
  aiPopup.style.overflowY = 'auto';
  aiPopup.style.fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  aiPopup.style.display = 'none';
  aiPopup.style.boxSizing = 'border-box';
  
  const aiContent = document.createElement('div');
  aiContent.className = 'freegrammar-content';
  aiContent.style.fontSize = '13px';
  aiContent.style.lineHeight = '1.5';
  aiContent.style.wordWrap = 'break-word';
  aiContent.style.whiteSpace = 'pre-wrap';
  
  // Append elements to the DOM
  aiPopup.appendChild(aiContent);
  document.body.appendChild(correctButton);
  document.body.appendChild(aiPopup);
  
  console.log("FREEGRAMMAR+: ELEMENTS CREATED");
  
  // Load saved display mode from storage
  chrome.storage.local.get('displayMode', (result) => {
    currentMode = result.displayMode || 'default';
    console.log(`FREEGRAMMAR+: Loaded mode: ${currentMode}`);
    applyMode(currentMode);
    applyButtonMode(currentMode);
  });
  
  // Listen for mode changes from background script
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'modeChanged') {
      currentMode = request.mode;
      console.log(`FREEGRAMMAR+: Mode changed to ${currentMode}`);
      applyMode(currentMode);
      applyButtonMode(currentMode);
      
      // If popup is currently visible, update its style immediately
      if (aiPopup.style.display === 'block') {
        applyMode(currentMode);
      }
    }
  });
  
  // Apply styling based on current mode
  function applyMode(mode) {
    // Reset popup styles
    aiPopup.style.backgroundColor = '';
    aiPopup.style.color = '';
    aiPopup.style.border = '';
    aiPopup.style.boxShadow = '';
    aiPopup.style.opacity = '';
    aiPopup.style.borderRadius = '';
    aiPopup.style.padding = '';
    aiPopup.style.width = '';
    aiPopup.style.fontFamily = '';
    aiContent.style.color = '';
    aiContent.style.fontSize = '';
    aiContent.style.lineHeight = '';
    
    switch(mode) {
      case 'default':
        // Mode 1: Dark theme (Grammarly-inspired)
        aiPopup.style.backgroundColor = '#1f1f1f';
        aiPopup.style.color = '#e5e5e5';
        aiPopup.style.border = '1px solid #3a3a3a';
        aiPopup.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.4)';
        aiPopup.style.opacity = '1';
        aiPopup.style.borderRadius = '10px';
        aiPopup.style.padding = '14px';
        aiPopup.style.width = '320px';
        aiPopup.style.fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        aiContent.style.color = '#e5e5e5';
        aiContent.style.fontSize = '14px';
        aiContent.style.lineHeight = '1.6';
        break;
        
      case 'unobtrusive':
        // Mode 2: Original style - white, no rounded corners, smaller text
        aiPopup.style.backgroundColor = '#ffffff';
        aiPopup.style.color = '#333';
        aiPopup.style.border = 'none';
        aiPopup.style.boxShadow = 'none';
        aiPopup.style.opacity = '1';
        aiPopup.style.borderRadius = '0px';
        aiPopup.style.padding = '8px';
        aiPopup.style.width = '280px';
        aiPopup.style.fontFamily = 'Roboto, sans-serif';
        aiContent.style.color = '#333';
        aiContent.style.fontSize = '12px';
        aiContent.style.lineHeight = '1.4';
        break;
    }
  }
  
  // Apply button styling based on current mode
  function applyButtonMode(mode) {
    // Note: Don't reset position (top, left) or display properties here
    // They are managed by handleSelection
    
    switch(mode) {
      case 'default':
        // Mode 1: Larger green dot (dark theme)
        correctButton.textContent = '';
        correctButton.style.backgroundColor = '#15c39a';
        correctButton.style.color = 'white';
        correctButton.style.padding = '0';
        correctButton.style.fontSize = '6px';
        correctButton.style.borderRadius = '50%';
        correctButton.style.boxShadow = '0 2px 6px rgba(21, 195, 154, 0.4)';
        correctButton.style.fontWeight = '400';
        correctButton.style.border = 'none';
        correctButton.style.opacity = '1';
        correctButton.style.width = '14px';
        correctButton.style.height = '14px';
        correctButton.style.lineHeight = '14px';
        break;
        
      case 'unobtrusive':
        // Mode 2: Small gray circle (like original extension)
        correctButton.textContent = '';
        correctButton.style.backgroundColor = '#d0d0d0';
        correctButton.style.color = 'white';
        correctButton.style.padding = '0';
        correctButton.style.fontSize = '6px';
        correctButton.style.borderRadius = '50%';
        correctButton.style.boxShadow = 'none';
        correctButton.style.fontWeight = '400';
        correctButton.style.border = 'none';
        correctButton.style.opacity = '1';
        correctButton.style.width = '10px';
        correctButton.style.height = '10px';
        correctButton.style.lineHeight = '10px';
        break;
    }
  }
  
  // Variables for state management
  let selectedText = '';
  let streamController = null;
  let selectionTimeout = null;
  
  // Selection handler - shows "correct" button
  function handleSelection() {
    // Clear any existing timeout
    if (selectionTimeout) {
      clearTimeout(selectionTimeout);
    }
    
    // Add a small delay to ensure selection is complete
    selectionTimeout = setTimeout(() => {
    try {
      const selection = window.getSelection();
      selectedText = selection.toString().trim();
      
      if (selectedText && selectedText.length > 0) {
        const range = selection.getRangeAt(0);
        
          // Position at end of selection (like original extension)
        const endRange = range.cloneRange();
        endRange.collapse(false); // Collapse to end
        const rect = endRange.getBoundingClientRect();
        
          // Position button right after the last letter
        const top = window.scrollY + rect.top;
        const left = window.scrollX + rect.left + 2;
        
          console.log(`FREEGRAMMAR+: Text selected, showing correct button`);
          
          // Position and show button
          correctButton.style.top = `${top}px`;
          correctButton.style.left = `${left}px`;
          correctButton.style.display = 'block';
      } else {
          // Hide button when no selection
          correctButton.style.display = 'none';
          hidePopup();
        }
      } catch (error) {
        console.error(`FREEGRAMMAR+ ERROR: ${error.message}`);
        correctButton.style.display = 'none';
        hidePopup();
      }
    }, 100);
  }
  
  // Handle "correct" button click
  function handleCorrectClick(e) {
    e.stopPropagation();
    console.log("FREEGRAMMAR+: Correct button clicked");
    
    if (selectedText) {
      // Get button position to position popup nearby
      const rect = correctButton.getBoundingClientRect();
      const top = window.scrollY + rect.bottom + 5;
      const left = window.scrollX + rect.left;
      
      // Ensure popup doesn't go off-screen
      const popupLeft = Math.min(left, window.innerWidth + window.scrollX - 320);
      
      // Position and show popup
      aiPopup.style.top = `${top}px`;
      aiPopup.style.left = `${popupLeft}px`;
      aiPopup.style.display = 'block';
      
      // Apply current mode styling
      applyMode(currentMode);
      
      // Show loading indicator
      aiContent.textContent = 'Correcting...';
      
      // Get grammar-enhanced version
      getGrammarEnhancement(selectedText);
    }
  }
  
  // Handle clicks outside popup and button
  function handleDocumentClick(e) {
    // Hide popup if clicking outside of it
    if (
      aiPopup.style.display === 'block' && 
      !aiPopup.contains(e.target) && 
      e.target !== correctButton
    ) {
      hidePopup();
    }
    
    // Hide button if clicking outside and popup is not visible
    if (
      correctButton.style.display === 'block' &&
      !correctButton.contains(e.target) &&
      aiPopup.style.display === 'none'
    ) {
      correctButton.style.display = 'none';
    }
  }
  
  // Hide popup
  function hidePopup(abortStream = true) {
    aiPopup.style.display = 'none';
    aiContent.innerHTML = '';
    
    if (abortStream && streamController) {
      streamController.abort();
      streamController = null;
    }
  }
  
  // Call API for grammar enhancement
  async function getGrammarEnhancement(text) {
    console.log("FREEGRAMMAR+: Fetching grammar enhancement");
    const apiKey = CONFIG.OPENAI_API_KEY;
    const url = 'https://api.openai.com/v1/chat/completions';
    
    // Abort any existing request before starting new one
    if (streamController) {
      console.log("FREEGRAMMAR+: Aborting previous request");
      streamController.abort();
    }
    
    streamController = new AbortController();
    const signal = streamController.signal;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: [
            {
              role: 'system',
              content: 'You are a grammar enhancement assistant. Your task is to take the user\'s text and return ONLY the corrected and enhanced version with improved grammar, clarity, and style. Do not add explanations, comments, or any extra text. Just return the enhanced version of the original text, maintaining the same meaning and tone.'
            },
            {
              role: 'user',
              content: text
            }
          ],
          stream: false
        }),
        signal: signal
      });
  
      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }
  
      const data = await response.json();
      const enhancedText = data.choices[0]?.message?.content || '';
      
      // Clear loading indicator and show result
      aiContent.textContent = enhancedText;
      
    } catch (error) {
      if (error.name === 'AbortError') {
        console.log("FREEGRAMMAR+: Fetch aborted");
      } else {
        aiContent.innerHTML = `Error: ${error.message || 'Unable to enhance grammar'}`;
        console.error(`FREEGRAMMAR+ API ERROR: ${error.message}`);
      }
    } finally {
      streamController = null;
    }
  }
  
  // Add event listeners
  correctButton.addEventListener('click', handleCorrectClick);
  document.addEventListener('click', handleDocumentClick);
  
  // Selection event listeners - show "correct" button on selection
  document.addEventListener('mouseup', handleSelection);
  document.addEventListener('keyup', handleSelection);
  
  console.log("FREEGRAMMAR+: INITIALIZATION COMPLETE");
})();
