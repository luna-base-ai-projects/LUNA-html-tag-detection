# GrapesJS Re-implementation

A modern, extensible, and performant visual web page builder framework re-implementation using React 18, TypeScript, and Redux Toolkit.

## 🚀 Features

- **Visual Canvas**: Drag-and-drop interface with zoom/pan capabilities
- **Component Library**: Pre-built HTML elements, text components, media components, and form elements
- **Style Management**: Visual CSS editor with real-time preview
- **Undo/Redo System**: Full history management with keyboard shortcuts
- **Responsive Design**: Preview across desktop, tablet, and mobile viewports
- **Performance Monitoring**: Built-in performance tracking and optimization
- **Plugin Architecture**: Extensible system for custom components and functionality

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **State Management**: Redux Toolkit + RTK Query
- **Styling**: Styled Components (CSS-in-JS)
- **Build Tool**: Vite
- **Testing**: Jest + React Testing Library
- **Performance**: Web APIs and custom monitoring

## 📦 Installation

### Prerequisites

- Node.js 16+
- npm, yarn, or pnpm

### Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd grapesjs-reimplementation
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
grapesjs-reimplementation/
├── src/
│   ├── components/           # React components
│   │   ├── Canvas.tsx      # Main canvas area
│   │   ├── Sidebar.tsx     # Left sidebar
│   │   ├── Toolbar.tsx     # Top toolbar
│   │   ├── ComponentLibrary.tsx  # Draggable components
│   │   ├── PropertyPanel.tsx     # Property editor
│   │   ├── ComponentRenderer.tsx  # Individual component renderer
│   │   └── NotificationContainer.tsx  # System notifications
│   ├── hooks/              # Custom React hooks
│   │   ├── useCanvas.ts    # Canvas operations
│   │   ├── useComponents.ts # Component management
│   │   ├── useStyles.ts     # Style management
│   │   ├── useProject.ts    # Project operations
│   │   ├── useUI.ts        # UI state management
│   │   ├── useDragAndDrop.ts # Drag and drop functionality
│   │   └── useUndoRedo.ts  # Undo/redo operations
│   ├── store/              # Redux store configuration
│   │   ├── index.ts        # Store setup
│   │   ├── canvasSlice.ts  # Canvas state
│   │   ├── componentsSlice.ts # Component state
│   │   ├── stylesSlice.ts  # Style state
│   │   ├── projectSlice.ts # Project state
│   │   └── uiSlice.ts      # UI state
│   ├── styles/             # Global styles
│   │   └── GlobalStyles.ts # Styled Components global styles
│   ├── utils/              # Utility functions
│   │   ├── idGenerator.ts  # Unique ID generation
│   │   ├── domHelpers.ts   # DOM manipulation helpers
│   │   ├── styleHelpers.ts # CSS manipulation helpers
│   │   ├── validationHelpers.ts # Data validation
│   │   └── performanceHelpers.ts # Performance monitoring
│   ├── core/               # Core modules (future)
│   │   ├── index.ts        # Core module exports
│   │   ├── components/     # Component system
│   │   ├── renderer/       # Canvas rendering
│   │   ├── styles/         # Style engine
│   │   └── plugins/        # Plugin system
│   ├── App.tsx            # Main application component
│   ├── main.tsx           # Application entry point
│   └── index.css          # Base styles
├── public/                # Static assets
├── package.json          # Dependencies and scripts
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
└── jest.config.js       # Testing configuration
```

## 🎯 Core Concepts

### State Management

The application uses Redux Toolkit for state management with separate slices for different concerns:

- **Canvas**: Manages canvas state, zoom, pan, components, and selection
- **Components**: Handles component lifecycle, history, and undo/redo
- **Styles**: Manages component styles, global styles, and themes
- **Project**: Handles project data, persistence, and versioning
- **UI**: Controls UI state like sidebar, panels, notifications, and loading states

### Component System

Components are the building blocks of the visual editor:

- **Structure**: Each component has an ID, type, content, styles, and properties
- **Rendering**: Components are rendered dynamically based on their type
- **Styling**: Real-time style editing with immediate preview
- **Interaction**: Drag-and-drop, selection, and manipulation

### Hooks

Custom hooks encapsulate business logic and provide clean APIs:

- **useCanvas**: Canvas operations and state management
- **useComponents**: Component CRUD operations and history
- **useStyles**: Style management and CSS generation
- **useProject**: Project persistence and data management
- **useUI**: UI state and user interactions
- **useDragAndDrop**: Drag and drop functionality
- **useUndoRedo**: Undo/redo system with keyboard shortcuts

## 🎨 Styling

The application uses Styled Components for styling:

- **Theme-based**: Consistent theming with CSS variables
- **Component-scoped**: Styles are scoped to components
- **Dynamic**: Runtime style generation and updates
- **Responsive**: Mobile-first responsive design

## ⚡ Performance

Built-in performance monitoring and optimization:

- **Performance Monitoring**: Track component render times and interactions
- **Lazy Loading**: Components and features load on demand
- **Virtual Scrolling**: Efficient rendering of large component lists
- **Optimization**: Device and network-aware optimizations

## 🔧 Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Lint code
npm run lint

# Type check
npm run type-check
```

### Testing

The project uses Jest and React Testing Library for testing:

- **Unit Tests**: Test individual components and hooks
- **Integration Tests**: Test component interactions
- **Performance Tests**: Monitor and optimize performance
- **Accessibility Tests**: Ensure WCAG compliance

### Building

```bash
npm run build
```

This creates a `dist` folder with optimized production builds.

## 🚀 Deployment

### Static Deployment

The application can be deployed as a static site:

1. Build the application:

   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to any static hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static file hosting

### Environment Variables

Create a `.env` file for environment-specific configuration:

```env
VITE_APP_NAME=GrapesJS Re-implementation
VITE_APP_VERSION=1.0.0
VITE_API_BASE_URL=https://api.example.com
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

### Development Guidelines

- Follow TypeScript best practices
- Use ESLint and Prettier for code formatting
- Write tests for new features
- Update documentation for API changes
- Follow the existing code style and structure

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by the original GrapesJS project
- Built with modern React ecosystem
- Uses Redux Toolkit for state management
- Styled Components for styling
- Vite for fast development and building

## 📞 Support

For support, questions, or feature requests:

1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information
4. Join our community discussions

---

**Happy coding! 🎉**
# LUNA-html-tag-detection
