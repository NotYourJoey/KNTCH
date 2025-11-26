# Knitich - Interactive Crochet Company Website

A modern, interactive website for Knitich, a crochet company, built with cutting-edge web technologies and smooth animations.

## ✨ Features

- **Interactive Hero Section** with 3D Three.js yarn animations
- **Smooth Animations** using Framer Motion and GSAP
- **Responsive Design** that works on all devices
- **Modern UI/UX** with Tailwind CSS and custom components
- **Product Showcase** with filtering and interactive cards
- **Image Gallery** with lightbox functionality
- **Contact Form** with validation and animations
- **Floating Elements** using GSAP for ambient animations

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS + SCSS + PostCSS
- **Animations**: Framer Motion + GSAP
- **3D Graphics**: Three.js
- **Build Tool**: Vite
- **Package Manager**: npm

## 🎨 Design Features

- **Custom Color Palette**: Brand-specific colors (#ffd600, #4461ab, #fefefe, #c41262, #1ab1ce, #16192c)
- **Typography**: Playfair Display (headings), Inter (body), Dancing Script (accent)
- **Smooth Transitions**: Hover effects, page transitions, and micro-interactions
- **Layered Animations**: CSS keyframes and GSAP for complex animations

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd knitich-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section with 3D elements
│   ├── About.tsx       # Company information
│   ├── Products.tsx    # Product showcase
│   ├── Gallery.tsx     # Image gallery
│   ├── Contact.tsx     # Contact form
│   ├── Footer.tsx      # Site footer
│   └── FloatingYarn.tsx # GSAP animated elements
├── App.tsx             # Main app component
├── main.tsx            # React entry point
└── index.css           # Global styles and Tailwind
```

## 🎭 Animation Features

### Framer Motion
- Page transitions and scroll animations
- Interactive hover effects
- Staggered content reveals
- Smooth form interactions

### GSAP
- Floating yarn elements
- Complex timeline animations
- Performance-optimized animations
- Ambient background effects

### Three.js
- 3D yarn ball animations
- Interactive 3D elements
- Responsive 3D canvas
- Optimized rendering

## 🎨 Customization

### Colors
The website uses a custom color palette defined in `tailwind.config.js`:

```javascript
colors: {
  'knitich': {
    'primary': '#ffd600',    // Yellow
    'secondary': '#4461ab',  // Blue
    'accent': '#c41262',     // Pink
    'tertiary': '#1ab1ce',   // Cyan
    'dark': '#16192c',       // Dark Blue
    'light': '#fefefe'       // White
  }
}
```

### Typography
- **Display**: Playfair Display for headings
- **Body**: Inter for body text
- **Handwriting**: Dancing Script for accents

## 📱 Responsive Design

- Mobile-first approach
- Responsive grid layouts
- Adaptive navigation
- Touch-friendly interactions
- Optimized for all screen sizes

## 🚀 Performance Features

- Lazy loading animations
- Optimized 3D rendering
- Efficient GSAP animations
- Minimal bundle size
- Fast page loads

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- TypeScript for type safety
- ESLint for code quality
- Prettier for formatting
- Component-based architecture

## 🌟 Key Components

### Hero Section
- Animated text reveals
- 3D Three.js yarn animations
- Interactive call-to-action buttons
- Smooth scroll indicator

### Products
- Category filtering
- Interactive product cards
- Hover effects and animations
- Responsive grid layout

### Gallery
- Lightbox functionality
- Image navigation
- Smooth transitions
- Responsive grid

### Contact Form
- Form validation
- Interactive inputs
- Smooth animations
- Contact information cards

## 🎯 Future Enhancements

- E-commerce integration
- User authentication
- Blog section
- Advanced 3D interactions
- PWA capabilities
- Multi-language support

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support, please contact:
- Email: hello@knitich.com
- Website: [knitich.com](https://knitich.com)

---

**Built with ❤️ for the crochet community**


