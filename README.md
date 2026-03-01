# 🍯 Jaggery Marketing Website

A modern, clean marketing website for premium jaggery products built with Angular 17+. The design is inspired by Apple's minimalist aesthetic, featuring smooth animations, responsive layouts, and professional typography.

## ✨ Features

- **Home Page**: Hero section, featured products, benefits overview, testimonials, and CTA sections
- **About Page**: Company story, values, timeline history, production process, and team
- **Products Page**: Filterable product catalog with categories, pricing, and detailed information
- **Benefits Page**: Health benefits, nutrition facts, jaggery vs sugar comparison, FAQs
- **Contact Page**: Contact form, company information, and quick FAQ section

## 🎨 Design Highlights

- Apple-inspired minimalist design
- Responsive layout (mobile-first)
- Smooth animations and transitions
- Professional typography
- Warm, earthy color palette reflecting the natural product
- Modern card-based UI components

## 🛠 Tech Stack

- **Framework**: Angular 17+
- **Language**: TypeScript
- **Styling**: SCSS
- **Routing**: Angular Router with lazy loading
- **Forms**: Angular Reactive Forms

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
ng serve
```

3. Open your browser and navigate to `http://localhost:4200/`

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── header/       # Navigation header
│   │   └── footer/       # Site footer
│   ├── pages/
│   │   ├── home/         # Home page
│   │   ├── about/        # About page
│   │   ├── products/     # Products catalog
│   │   ├── benefits/     # Health benefits
│   │   └── contact/      # Contact form
│   ├── app.routes.ts     # Route configuration
│   └── app.ts            # Root component
├── styles.scss           # Global styles
└── index.html            # Main HTML file
```

## 🏗 Building for Production

```bash
ng build
```

Build artifacts will be stored in the `dist/` directory.

## 📝 Notes

- Product images are currently using emoji placeholders - replace with actual product images
- Contact form is simulated - integrate with backend API for production
- Social media links are placeholders - update with actual URLs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is for demonstration purposes.

---

Built with ❤️ using Angular

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
