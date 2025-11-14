<div align="center">
  <img src="src/assets/full-logo.png" alt="Maxlin Logo" height="80">
  <br><br>

<p align="center">
  <!-- Project -->
  <img src="https://img.shields.io/badge/Project-Maxlin%20Enterprise-blueviolet?style=flat-square" />
  <img src="https://img.shields.io/badge/Status-Production%20Ready-brightgreen?style=flat-square" />

  <!-- Tech Stack -->
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-Bundler-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-Framework-38B2AC?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/shadcn%2Fui-Components-black?style=flat-square&logo=radixui&logoColor=white" />
  <img src="https://img.shields.io/badge/Lucide%20React-Icons-black?style=flat-square" />

  <!-- Tools -->
  <img src="https://img.shields.io/badge/TanStack%20Query-Data%20Fetching-FF4154?style=flat-square&logo=reactquery&logoColor=white" />
  <img src="https://img.shields.io/badge/Embla%20Carousel-UI%20Carousel-orange?style=flat-square" />
  <img src="https://img.shields.io/badge/React%20Hook%20Form-Forms-EC5990?style=flat-square&logo=reacthookform&logoColor=white" />
  <img src="https://img.shields.io/badge/Date--fns-Date%20Utilities-blue?style=flat-square" />

  <!-- Deployment -->
  <img src="https://img.shields.io/badge/Netlify-Deployment-00C7B7?style=flat-square&logo=netlify&logoColor=white" />
</p>

</div>

Maxlin Enterprise Limited is Zambia's leading provider of comprehensive cleaning and hygiene solutions, serving both commercial and residential clients with excellence since 2006. This modern, responsive website showcases our 18+ years of expertise in delivering professional cleaning services across Zambia.


<div align="center">
  <img src="src/assets/maxlin-mockup.png" alt="Desktop & Mobile Device Mockup" width="800">
   <p align="center">
      <br>
  🔗 <a href="https://maxlin-custom-site.netlify.app/" target="_blank">Live Site: Maxlin on Netlify</a>
</p>
</div>


<br><br>


## 🌟 Key Features

### Professional Service Showcase
- **Comprehensive Service Catalog**: Display of all cleaning services including commercial cleaning, pest control, fumigation, carpet cleaning, and specialized hygiene solutions
- **Product Portfolio**: Featured cleaning products and supplies available for purchase
- **Interactive Hero Section**: Dynamic carousel showcasing our team and service offerings with smooth transitions

### User Experience
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile viewing experiences
- **Smooth Animations**: Engaging fade-in and scroll animations throughout the site
- **Loading Screen**: Professional branded loading experience with company logo
- **Journey Section**: Visual storytelling of our company history and values
- **Client Testimonials**: Rotating carousel of customer success stories
- **Process Visualization**: Step-by-step breakdown of our service delivery approach

### Contact & Engagement
- **Multiple CTAs**: Strategically placed call-to-action buttons for quote requests
- **Contact Information**: Easily accessible phone and email contact details
- **Service Navigation**: Smooth scroll functionality to different page sections
- **Statistics Display**: Key company metrics showcasing experience and client satisfaction

### Content Management
- **Blog Integration**: Three featured blog posts on cleaning tips and healthy home maintenance
- **News Section**: Latest updates and company announcements
- **Client Logos**: Showcase of major clients and partnerships

## 🛠 Technology Stack

### Frontend Framework
- **React 18.3**: Modern component-based UI library
- **TypeScript**: Type-safe development environment
- **Vite**: Lightning-fast build tool and dev server

### Styling & UI
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **shadcn/ui**: High-quality, accessible UI component library built on Radix UI
- **Lucide React**: Beautiful, customizable icon library
- **Custom Animations**: Tailwind CSS animations with custom keyframes

### Additional Libraries
- **React Router DOM**: Client-side routing and navigation
- **TanStack Query**: Server state management
- **Embla Carousel**: Touch-friendly carousel component
- **React Hook Form**: Efficient form handling
- **Date-fns**: Date utility library

## 📁 Project Structure

```
maxlin-enterprise/
├── public/
│   ├── lovable-uploads/       # Company images and assets
│   ├── _redirects              # Netlify routing configuration
│   ├── 404.html               # Custom 404 page
│   └── favicon.png            # Company favicon (eagle logo)
├── src/
│   ├── assets/                # Static assets (logo)
│   ├── components/
│   │   ├── ui/               # Reusable UI components (shadcn)
│   │   ├── Header.tsx        # Navigation header with CTA
│   │   ├── HeroSection.tsx   # Dynamic hero carousel
│   │   ├── JourneySection.tsx # Company story
│   │   ├── ServicesSection.tsx # Service offerings
│   │   ├── ProductsSection.tsx # Product catalog
│   │   ├── WhyMaxlinSection.tsx # Value propositions
│   │   ├── ClientsSection.tsx  # Client logos
│   │   ├── ProcessSection.tsx  # Service process
│   │   ├── TestimonialsSection.tsx # Customer reviews
│   │   ├── NewsSection.tsx    # Latest updates
│   │   ├── CTASection.tsx     # Final call-to-action
│   │   ├── Footer.tsx         # Site footer
│   │   └── LoadingScreen.tsx  # Branded loading experience
│   ├── pages/
│   │   ├── Index.tsx          # Home page
│   │   ├── NotFound.tsx       # 404 error page
│   │   └── blog/              # Blog post pages
│   │       ├── HealthyHomeMaintenance.tsx
│   │       ├── EcoFriendlyProducts.tsx
│   │       └── KitchenCleaningTips.tsx
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utility functions
│   ├── App.tsx                # Root application component
│   ├── main.tsx               # Application entry point
│   └── index.css              # Global styles and design tokens
├── tailwind.config.ts         # Tailwind configuration
└── vite.config.ts             # Vite build configuration
```

## 🎨 Design System

### Color Palette
The website uses a sophisticated color scheme with HSL values for easy theming:
- **Primary Colors**: Deep blue (hsl(230, 85%, 40%)) for trust and professionalism
- **Accent Colors**: Complementary tones for CTAs and highlights
- **Neutral Tones**: Carefully selected grays for text and backgrounds
- **Semantic Tokens**: All colors defined as CSS custom properties for consistency

### Typography
- **Headings**: Bold, modern font stack optimized for readability
- **Body Text**: Clean, professional typography with optimal line height
- **Responsive Sizing**: Fluid typography that scales across devices

### Component Variants
Custom button variants including:
- `btn-hero-primary`: Gradient primary buttons for hero CTAs
- Outline variants with hover states
- Mobile-optimized padding and sizing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd maxlin-enterprise

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## 🌐 Deployment

This project is configured for seamless deployment on Netlify with automatic routing and 404 handling. The site is deployed at: **maxlin-enterprise.com**

### Deployment Configuration
- **_redirects**: SPA routing configuration for Netlify
- **404.html**: Custom 404 page with automatic redirect
- **Automatic SSL**: HTTPS enabled by default
- **CDN Distribution**: Global content delivery for fast loading

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl, 2xl)

All components are optimized for each breakpoint with mobile-first design approach.

## ✨ Key Pages

1. **Home Page** (`/`): 
   - Dynamic hero section with service highlights
   - Complete service overview
   - Client testimonials and trust indicators
   - Call-to-action sections

2. **Blog Posts**:
   - `/blog/healthy-home-maintenance`: Tips for maintaining a healthy home
   - `/blog/eco-friendly-products`: Guide to eco-friendly cleaning
   - `/blog/kitchen-cleaning-tips`: Professional kitchen cleaning advice

3. **404 Page**: Custom error page with navigation back to home

## 🔧 Development Features

### Code Quality
- **TypeScript**: Full type safety across the codebase
- **ESLint**: Code linting and style enforcement
- **Component Organization**: Clear separation of concerns

### Performance Optimizations
- **Code Splitting**: Optimized bundle sizes with dynamic imports
- **Image Optimization**: Compressed and properly sized images
- **Lazy Loading**: Components and routes loaded on demand
- **CSS Optimization**: Purged and minified styles in production

### Development Tools
- **Hot Module Replacement**: Instant updates during development
- **TypeScript Checking**: Real-time type validation
- **Vite Dev Server**: Lightning-fast development experience

## 📄 License

This project is proprietary software owned by Maxlin Enterprise Limited.

## 🤝 Contributing

This is a commercial project. For inquiries about contributing or collaboration, please contact the company or lead developer for this project directly.

---
<p>
  <strong>Built diligently by Muma Kalobwe</strong> —
  <a href="mailto:mumathedeveloper@gmail.com?subject=Project%20Inquiry%20from%20GitHub&body=Hi%20Muma%2C%0A%0AI%20wanted%20to%20reach%20out%20regarding%20your%20project%20...">
    📧 Email the developer
  </a>
</p>

- **Alternatively you can copy this email directly:**

```bash
mumathedeveloper@gmail.com
```

---


**Maxlin Enterprise Limited - Your Partner in Professional Cleaning Excellence**

*Last Updated: November 2025*
