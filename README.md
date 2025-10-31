# FreeGrammar+ ✨

A Chrome extension that provides free grammar correction using cutting-edge technology. Simply select text and the corrected version will appear.

## Features

- 🎯 Select any text on a webpage to see a correction button
- ✨ Click to instantly get grammar-corrected version
- 🎨 Two beautiful display modes to choose from
- 🔄 Click the extension icon to toggle between display modes
- 👻 Unobtrusive design that doesn't interfere with your browsing
- 🆓 Completely free grammar correction

## Display Modes

- **Mode 1 (Default)**: Dark theme with Grammarly-inspired design and green indicator
- **Mode 2 (Unobtrusive)**: Subtle minimal white style for distraction-free reading

Click the extension icon to toggle between modes!

## Installation

1. Download or clone this repository
2. Copy `config.example.js` to `config.js`
3. Open `config.js` and add your OpenAI API key:
   ```javascript
   const CONFIG = {
     OPENAI_API_KEY: 'your-actual-api-key-here'
   };
   ```
4. Open Chrome and navigate to `chrome://extensions/`
5. Enable "Developer mode" by toggling the switch in the top right corner
6. Click "Load unpacked" and select the folder containing this extension
7. The extension is now installed and ready to use

**Note**: The `config.js` file is git-ignored and will not be committed to your repository.

## Usage

1. Select any text on a webpage
2. A correction button will appear near your selection
3. Click the button to see the grammar-corrected version
4. Click the extension icon to change display modes
5. Click anywhere outside the popup to dismiss it

## Privacy Note

This extension uses cutting-edge AI technology to correct grammar. The selected text is processed to provide accurate corrections.

## License

MIT 