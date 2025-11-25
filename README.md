# SocialHub - React + Tailwind CSS Social Media Dashboard

A modern, fully responsive social media dashboard built with React and Tailwind CSS. Features dark mode, interactive posts, stories, and a beautiful gradient design.

![React](https://img.shields.io/badge/React-18.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-cyan)
![Vite](https://img.shields.io/badge/Vite-7.2-purple)

## ✨ Features

### 🎨 User Interface
- **Modern Design** - Beautiful gradient color scheme (purple/pink)
- **Dark Mode** - Toggle between light and dark themes
- **Glassmorphism** - Backdrop blur effects on header
- **Responsive** - Works perfectly on mobile, tablet, and desktop
- **Smooth Animations** - Hover effects and transitions throughout

### 📱 Components

#### Sidebar Navigation
- Desktop sidebar with full navigation
- Mobile bottom navigation bar
- Active state indicators
- Notification badges (5 notifications, 3 messages)
- Dark mode toggle button

#### Header
- Sticky header with backdrop blur
- Search bar for posts, people, and topics
- User profile with avatar
- Notification bell with indicator

#### Stories
- Horizontal scrolling story carousel
- Add your own story button
- Gradient ring indicators
- 7 sample stories with emojis

#### Post Feed
- Create post input with media options
- Interactive post cards with:
  - Like functionality (heart animation)
  - Comment system (expandable)
  - Share button
  - Post images
  - User avatars
  - Timestamps
- 4 sample posts with varied content

#### Right Sidebar
- **Trending Topics** - 5 trending hashtags with post counts
- **Suggested Users** - 3 user suggestions with follow buttons
- **Footer Links** - About, Help, Privacy, Terms

### 🔥 Interactive Features

1. **Like System** - Click heart to like/unlike posts
2. **Comments** - Expand to view and write comments
3. **Dark Mode** - Toggle between themes
4. **Navigation** - Active tab highlighting
5. **Hover Effects** - Interactive buttons and cards
6. **Responsive** - Adapts to all screen sizes

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd "Social Media Dashboard"

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
Social Media Dashboard/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Navigation sidebar
│   │   ├── Header.jsx            # Top header with search
│   │   ├── Stories.jsx           # Story carousel
│   │   ├── PostFeed.jsx          # Main feed container
│   │   ├── PostCard.jsx          # Individual post component
│   │   └── RightSidebar.jsx      # Trending & suggestions
│   ├── App.jsx                   # Main app component
│   ├── index.css                 # Tailwind styles
│   └── main.jsx                  # App entry point
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Technologies Used

- **React 18.3** - UI library
- **Tailwind CSS 4.0** - Utility-first CSS framework
- **Vite 7.2** - Build tool and dev server
- **JavaScript (ES6+)** - Programming language

## 💡 Key Concepts Demonstrated

### React Concepts
- ✅ Functional components
- ✅ React Hooks (useState)
- ✅ Props and state management
- ✅ Component composition
- ✅ Event handling
- ✅ Conditional rendering

### Tailwind CSS Features
- ✅ Utility classes
- ✅ Responsive design (sm, md, lg breakpoints)
- ✅ Dark mode (dark: prefix)
- ✅ Gradients (bg-gradient-to-r)
- ✅ Transitions and animations
- ✅ Custom scrollbar hiding
- ✅ Backdrop blur effects

### Best Practices
- ✅ Component-based architecture
- ✅ Reusable components
- ✅ Clean code structure
- ✅ Semantic HTML
- ✅ Accessibility considerations
- ✅ Mobile-first design

## 📊 Sample Data

The dashboard includes sample data for:
- 7 stories (including "Add Story")
- 4 posts with varied content
- 5 trending topics
- 3 user suggestions
- Notification badges

## 🎨 Color Scheme

- **Primary Gradient**: Purple (#9333EA) to Pink (#EC4899)
- **Background Light**: Gray-50 to Gray-100
- **Background Dark**: Gray-900 to Gray-800
- **Accent Colors**: Red (likes), Blue (links), Green (success)

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (bottom navigation)
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px (full sidebar)

## 🚀 Future Enhancements

Potential features to add:
- [ ] Real-time updates
- [ ] User authentication
- [ ] Backend API integration
- [ ] Image upload functionality
- [ ] Video posts
- [ ] Direct messaging
- [ ] Notifications panel
- [ ] User profiles
- [ ] Post editing/deletion
- [ ] Advanced search filters

## 📄 License

This is a sample project for portfolio purposes.

## 👨‍💻 Author

**Aryan**
- Portfolio: [Your Portfolio URL]
- GitHub: [@sachananaryan](https://github.com/sachananaryan)

---

**Built with ❤️ using React and Tailwind CSS**
