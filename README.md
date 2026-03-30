# Calculator Application

A clean, simple calculator application with a green and white color scheme.

## Project Setup

### Prerequisites
- Node.js (optional - for development server)
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Installation & Running

#### Option 1: Using http-server (Recommended)
```bash
npm install -g http-server
npm start
```
Then open `http://localhost:8000` in your browser.

#### Option 2: Direct File Access
Simply open `index.html` in your web browser.

#### Option 3: Using Python
```bash
python -m http.server 8000
# or for Python 2:
python -m SimpleHTTPServer 8000
```
Then open `http://localhost:8000` in your browser.

## Features

- ✅ Basic arithmetic operations (+, -, *, /)
- ✅ Decimal point support
- ✅ Clear/Reset functionality
- ✅ Keyboard support
- ✅ Error handling (e.g., division by zero)
- ✅ Responsive design
- ✅ Green and white color scheme

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Input numbers |
| `+` `-` `*` `/` | Operators |
| `Enter` or `=` | Calculate result |
| `.` | Add decimal point |
| `Backspace` | Remove last digit |
| `Escape` | Clear all |

## Project Structure

```
calculator-project/
├── index.html          # Main HTML file
├── styles.css          # Styling (green & white theme)
├── script.js           # Calculator logic
├── package.json        # Project metadata
└── README.md           # This file
```

## Color Palette

- **Primary Green**: #2E7D32
- **Secondary Green**: #81C784
- **White**: #FFFFFF
- **Text (Dark Green)**: #1B5E20

## Development

### Running in Development Mode
```bash
npm run dev
```

### File Structure Notes
- `index.html`: Semantic HTML5 structure with accessible form elements
- `styles.css`: Responsive design with mobile-first approach
- `script.js`: Object-oriented calculator class with modular functions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Features in Progress

See the Trello board for upcoming features and enhancements.

## License

ISC
