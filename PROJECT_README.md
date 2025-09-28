# Vision - Research & Document Analysis Platform

A modern web application that helps researchers discover related work, find relevant experts, and expand their professional networks through AI-powered document analysis.

![Vision Platform](https://img.shields.io/badge/React-18.0+-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.0+-blue.svg)

## Features

### 🏠 Homepage
- Clean, modern design with gradient backgrounds
- Feature showcase with interactive icons
- Statistics section highlighting platform capabilities
- Call-to-action button leading to the dashboard

### 📋 About Page (Bento Box Design)
- Mission and vision statements
- Interactive feature cards with hover effects
- Values section with company principles
- Responsive grid layout with varied card sizes

### 🔧 Services Page
- Comprehensive service listings:
  - Document Upload & Analysis
  - Web Search & Data Gathering
  - Contact Information Extraction
  - Newsletter-Style Summaries
- Detailed feature breakdowns
- Visual service representations

### 📊 Dashboard
- File upload interface with drag-and-drop functionality
- Real-time analysis progress tracking
- Results summary with statistics
- Seamless navigation to search results

### 🔍 Search Results
- Expandable cards showing companies and researchers
- Relevance scoring with color-coded badges
- Contact information display
- Professional networking features

### 🔐 Authentication
- Modal-based sign-in/sign-up system
- Google OAuth integration (UI ready)
- Form validation and user feedback
- Secure password handling

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS 4.0
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Animations**: Lottie React (ready for integration)
- **Build Tool**: Vite
- **Development**: Hot Module Replacement (HMR)

## Getting Started

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vision
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5175` (or the port shown in terminal)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Navigation bar with auth modal
│   ├── FileUpload.tsx  # Drag-and-drop file upload
│   └── AuthModal.tsx   # Authentication modal
├── pages/              # Main application pages
│   ├── Home.tsx        # Landing page
│   ├── About.tsx       # About page with bento boxes
│   ├── Services.tsx    # Services overview
│   ├── Dashboard.tsx   # File upload dashboard
│   └── SearchResults.tsx # Search results display
├── App.tsx             # Main app component with routing
├── main.tsx           # Application entry point
└── index.css          # Global styles and Tailwind imports
```

## Design System

### Color Palette
- **Background**: Light gray (`#fafafa`) to blue gradient
- **Primary**: Blue (`#2563eb`) 
- **Secondary**: Purple (`#7c3aed`)
- **Accent Colors**: Green, Orange, Red for different elements
- **Text**: Gray scale from `#111827` to `#6b7280`

### Typography
- **Font Family**: Inter (Google Fonts)
- **Font Weights**: 300, 400, 500, 600, 700
- **Responsive sizing**: 4xl to 5xl for headings, lg to xl for body text

### Components
- **Border Radius**: Consistent use of `rounded-2xl` and `rounded-3xl`
- **Shadows**: Layered shadow system (`shadow-sm` to `shadow-2xl`)
- **Animations**: Smooth transitions with `duration-200` to `duration-300`
- **Hover Effects**: Transform and color transitions

## Features in Development

### Current MVP (✅ Completed)
- [x] Responsive navigation with routing
- [x] Modern homepage with feature showcase
- [x] About page with bento box layout
- [x] Services page with detailed offerings
- [x] File upload functionality (UI)
- [x] Search results display (dummy data)
- [x] Authentication modal
- [x] Mobile-responsive design

### Future Enhancements (🚧 Planned)
- [ ] Lottie animation integration
- [ ] Real file processing with RAG pipeline
- [ ] Backend API integration
- [ ] Google OAuth implementation
- [ ] Real-time search and analysis
- [ ] User profile management
- [ ] Document history and bookmarks
- [ ] Advanced filtering and sorting
- [ ] Email newsletter system
- [ ] Contact management system

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For questions or support, please contact the development team.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
