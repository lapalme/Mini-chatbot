# Chat UI App with el.js

[![Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/gugusdarmayanto)

A modern chat interface application built with **el.js** - a lightweight, chainable DOM manipulation library. Features WhatsApp-inspired design with dual-mode support (full-page and popup).

![Chat UI Preview](image/chat-ui.png)

## 📝 About

This project demonstrates how to create a responsive chat application using el.js for DOM manipulation. It showcases advanced UI patterns including dual-layout modes, dynamic message rendering, and WhatsApp-style speech bubbles.

## ✨ Features

### Core Chat Functionality
- 💬 Real-time messaging interface
- 🤖 Smart bot responses with context awareness
- ⏱️ Typing indicators with animated dots
- 🕐 Message timestamps
- 🗨️ WhatsApp-style speech bubbles with triangular pointers

### Dual Display Modes
- 🖥️ **Full Mode**: Centered large chat window (800px × 600px)
- 📱 **Popup Mode**: Compact floating widget with toggle button

### UI/UX Highlights
- 🎨 WhatsApp-inspired color scheme (teal header, green accents)
- 🌈 Fully customizable color themes via configuration
- ✨ Smooth animations and transitions
- 📱 Responsive design for all screen sizes
- 🔘 Floating action button for popup mode
- ❌ Close button in popup header
- 🎯 Configurable border radius (0px to any value)
- 🎨 Custom background colors
- 💫 Customizable box shadows
- 🤖 Custom bot name and icon (emoji or HTML)

### Advanced API Integration
- 🔌 Built-in `onChat` callback for API integration
- ⚡ Async/await support for API calls
- 🔄 Streaming response support (real-time text generation)
- 🔁 Automatic retry mechanism with exponential backoff
- ⏱️ Configurable typing delay
- ❌ Error handling with custom messages
- 🎭 Multiple response types:
  - **Plain Text**: Simple string responses
  - **HTML String**: Rich HTML content with interactive elements
  - **el.js Object**: Custom UI components built with el.js
- 💉 Dependency injection pattern for clean code:
  - `onChat: async (message, onStream, sendQuickReply) => {}`
  - No global variables needed
  - Scoped function access via closure

## 🚀 Quick Start

### 1. Using Local Server

```bash
# Start the server
node index.js

# Open in browser
http://localhost:3000
```

### 2. Direct Browser Opening

Simply open `index.html` in your browser.

## ⚙️ Configuration

Customize the chat appearance in `index.html` (lines 25-45):

```javascript
const chatConfig = {
  type: 'full',                   // 'full' or 'popup'
  
  // Size configuration
  full: {
    width: '800px',               // Full mode width
    height: '600px'               // Full mode height
  },
  popup: {
    width: '350px',               // Popup mode width
    height: '450px'               // Popup mode height
  },
  
  // Appearance configuration
  background: '#ffffff',          // Background color
  borderRadius: '12px',           // Border radius ('0px' for no radius)
  boxShadow: undefined,           // Custom box shadow (optional)
  botName: 'AI Assistant',        // Bot name displayed in header
  botIcon: '🤖',                  // Bot icon (emoji or HTML)
  
  // Color configuration
  primaryColor: '#25D366',        // Send button, focus border
  secondaryColor: '#128C7E',      // Gradient partner
  userMessageColor: '#DCF8C6',    // User message bubbles
  botAvatarColor1: '#00A884',     // Bot avatar gradient start
  botAvatarColor2: '#25D366',     // Bot avatar gradient end
  headerGradient1: '#075E54',     // Header gradient start
  headerGradient2: '#128C7E',     // Header gradient end
  
  // Chat callback configuration
  typingDelay: 1000,              // Typing indicator delay (ms)
  retryMessage: "Error message",  // Custom error message
  
  // onChat callback with dependency injection
  onChat: async (message, onStream, sendQuickReply) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // ✅ Response Type 1: Plain Text
    return `Response to: ${message}`;
    
    // ✅ Response Type 2: HTML String
    /*
    return `
      <div>
        <p>Halo! Ada yang bisa saya bantu?</p>
        <button onclick="sendQuickReply('Info')">ℹ️ Info</button>
      </div>
    `;
    */
    
    // ✅ Response Type 3: el.js Object (Custom UI)
    /*
    const buttonGroup = el('div')
      .css({'display': 'flex', 'gap': '8px'});
    
    const btnInfo = el('button')
      .text('ℹ️ Info')
      .css({'background': '#25D366', 'color': 'white'})
      .click(() => sendQuickReply('Info produk'));
    
    buttonGroup.child([btnInfo]);
    
    const customUI = el('div').child([
      el('p').text('Halo! Ada yang bisa saya bantu?'),
      buttonGroup
    ]);
    
    return { el: customUI };
    */
    
    // ✅ Streaming Response
    /*
    onStream("Hello");
    onStream(" World!");
    return; // Return undefined when streaming
    */
  }
};
```

## 📁 Project Structure

```
chat-ui/
├── index.html          # Main HTML file with configuration
├── index.js            # Simple HTTP server
├── el.js              # el.js DOM manipulation library
└── chat-ui/
    └── chat-ui.js      # Chat app logic (exported function)
```

## 💡 How It Works

The chat app is implemented as an exported function in `chat-ui/chat-ui.js`:

```javascript
import ChatUI from './chat-ui/chat-ui.js';

// Initialize the app with custom config
const chatApp = new ChatUI(chatConfig);
document.getElementById('app').appendChild(chatApp.getElement());
```

### Key el.js Usage Patterns

```javascript
// Create elements with chaining
const container = el('div')
    .id('chat-app')
    .css({ 
        'max-width': chatType === 'full' ? config.full.width : config.popup.width,
        'height': chatType === 'full' ? config.full.height : config.popup.height
    });

// Add children properly
container.child([header, messagesContainer, inputArea]);

// Call get() to append to DOM
container.get();

// For dynamic content, manipulate DOM directly
messagesContainer.el.appendChild(messageElement.get());
```

## 🎨 Color Themes

Pre-configured themes available in comments:

- 🟦 **Blue Theme**: Cyan/blue gradient scheme
- 🟩 **Green Theme**: Mint/green fresh look  
- 🟧 **Orange Theme**: Warm pink/orange combination

## ☕ Support

If you find this project helpful, consider buying me a coffee!

[![Support on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/gugusdarmayanto)

## 📄 License

MIT License

## 👨‍💻 Author

Created with ❤️ using el.js