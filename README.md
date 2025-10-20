# 🎨 Drawing App – Interactive Web Canvas

> A fully interactive drawing and shape-editing web application built using HTML5 Canvas, CSS3, and vanilla JavaScript. Create, edit, and export digital artwork with an intuitive interface and powerful shape manipulation tools.

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Canvas API](https://img.shields.io/badge/Canvas_API-FF6B6B?style=for-the-badge&logo=html5&logoColor=white)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technology Stack](#️-technology-stack)
- [Technical Implementation](#-technical-implementation)
- [Getting Started](#-getting-started)
- [Skills Demonstrated](#-skills-demonstrated)

## 🧠 Overview

The Drawing App enables users to:
- ✏️ Draw freely on a digital canvas
- 🔷 Create geometric shapes (rectangles, circles, triangles, lines)
- 🖌️ Use adjustable brushes and erasers
- 🎨 Customize colors, fill modes, and backgrounds
- 💾 Export artwork as PNG images
- 📝 Manage shapes with a real-time editable list

**Developed as part of the Multimedia university course**, focusing on dynamic graphical rendering with intuitive user controls.

## ✨ Features

### 🖌️ Drawing Tools
- **Brush Tool** – Freehand drawing with adjustable size
- **Eraser** – Remove unwanted strokes
- **Shape Tools** – Rectangles, circles, triangles, and lines

### 🎨 Customization
- **Color Picker** – Choose any color for strokes and fills
- **Fill Toggle** – Switch between outline and filled shapes
- **Background Selector** – Change canvas background color
- **Line Width Control** – Adjust stroke thickness

### 🧾 Shape Management
- **Live Shape List** – See all drawn shapes in real-time
- **Edit Mode** – Modify coordinates, size, and properties
- **Delete Shapes** – Remove individual elements
- **Canvas Reset** – Clear workspace with one click

### 💾 Export & Save
- **PNG Export** – Download your artwork as an image file
- **Responsive Design** – Works seamlessly across devices

<img width="1911" height="960" alt="image" src="https://github.com/user-attachments/assets/f6baedd0-b202-426c-b546-0cbf1e06e881" />

## ⚙️ Technology Stack
```text
┌─────────────────────────────────────┐
│  Frontend Technologies              │
├─────────────────────────────────────┤
│  • HTML5 (Canvas API)              │
│  • CSS3 (Responsive Design)        │
│  • JavaScript ES6 (Vanilla)        │
│  • DOM Manipulation                │
│  • Event-Driven Architecture       │
└─────────────────────────────────────┘
```

| Component | Technology |
|-----------|------------|
| **Languages** | HTML5, CSS3, JavaScript (ES6) |
| **APIs** | HTML5 Canvas API |
| **Libraries** | None – Pure Vanilla JS |
| **Architecture** | Event-driven, Modular JS |

## 🧩 Technical Implementation

### Canvas Rendering Engine
```javascript
// Implemented precise shape drawing with live preview
- getContext("2d") for 2D rendering
- Real-time preview while dragging
- Smooth rendering optimization
```

### Shape Management System
- **Custom object storage** for shape properties:
  - Type (rectangle, circle, triangle, line)
  - Position (x, y coordinates)
  - Dimensions (width, height, radius)
  - Style (color, line width, fill state)
- **CRUD operations** for shape manipulation

### Event-Driven Architecture
```javascript
Mouse Events → Canvas Actions
├── mousedown  → Start drawing
├── mousemove  → Live preview
└── mouseup    → Finalize shape
```

### Dynamic UI Synchronization
- Real-time DOM updates for shape list
- Bidirectional sync between canvas and sidebar
- Edit mode with numeric input validation

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required!

### Running the App

1. **Clone the repository**
```bash
   git clone https://github.com/yourusername/ProiectMultimedia.git
   cd ProiectMultimedia
```

2. **Open in browser**
```bash
   # Simply open the HTML file
   start 1_1094_IGNAT_RAMONA_VASILICA.html
   
   # Or use a local server (recommended)
   python -m http.server 8000
   # Then visit: http://localhost:8000
```

3. **Start drawing!** 🎨

### Project Structure
```
ProiectMultimedia/
├── 1_1094_IGNAT_RAMONA_VASILICA.html    # Main HTML file
├── 1_1094_IGNAT_RAMONA_VASILICA.css     # Styles
├── 1_1094_IGNAT_RAMONA_VASILICA.js      # JavaScript logic
└── media/                                # Tool icons
    ├── brush.svg
    ├── circle.svg
    ├── eraser.svg
    ├── line.svg
    ├── rectangle.svg
    └── triangle.svg
```

## 🧠 Skills Demonstrated

<table>
<tr>
<td>

**Frontend Development**
- HTML5 Canvas API
- CSS3 Responsive Design
- Vanilla JavaScript ES6
- DOM Manipulation

</td>
<td>

**Graphics Programming**
- 2D Canvas Rendering
- Shape Algorithms
- Real-time Preview
- Export Functionality

</td>
</tr>
<tr>
<td>

**Software Engineering**
- Modular Architecture
- Event-Driven Design
- Clean Code Practices
- State Management

</td>
<td>

**UI/UX Design**
- Intuitive Controls
- Visual Feedback
- Responsive Layout
- Accessibility

</td>
</tr>
</table>

## 📸 Screenshots

<!-- Adaugă screenshots aici când le ai -->
<!-- ![Main Interface](screenshots/main.png) -->
<!-- ![Shape Editing](screenshots/editing.png) -->
<!-- ![Export Feature](screenshots/export.png) -->

## 🎯 Future Enhancements

- [ ] Undo/Redo functionality
- [ ] Layer management
- [ ] Advanced shape properties (rotation, opacity)
- [ ] Custom brush patterns
- [ ] Collaborative drawing mode

## 📝 License

This project was created for educational purposes as part of the Multimedia university course.
