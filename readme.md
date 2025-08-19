# 7drawer

Collaborative Drawing Board

## Overview
7drawer is a real-time collaborative drawing application built with Node.js, Express, and Socket.IO. Users can draw together on a shared canvas, select colors from a palette, and see updates instantly.

![alt text](image.png)
## Features
- Real-time collaborative drawing
- Color palette with multiple color options
- Responsive canvas that fits the browser window
- Palette sticks to the bottom of the screen

## Folder Structure
```
7drawer/
├── package.json
├── package-lock.json
├── .gitignore
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)

### Installation
1. Clone the repository:
   ```powershell
   git clone <repo-url>
   cd 7drawer
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the server:
   ```powershell
   node script.js
   ```

### Usage
- Open your browser and navigate to `http://localhost:3000` (or the port specified in your server).
- Start drawing and collaborating!

## Technologies Used
- Node.js
- Express
- Socket.IO
- HTML5 Canvas
- CSS3

## Customization
- The color palette and background can be customized in `public/style.css` and `public/script.js`.
- The server logic can be extended for authentication, saving drawings, etc.

## License
This project is licensed under the ISC License.

---

For any questions or contributions, feel free to open an issue or pull request.