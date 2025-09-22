# Sujith Kumar A - Portfolio

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## Features

- 🎨 Modern, clean design with Tailwind CSS
- 📱 Fully responsive across all devices
- ⚡ Fast loading with Vite
- 🎭 Smooth animations with Framer Motion
- 🧭 React Router for seamless navigation
- 📊 Multiple sections showcasing different aspects of your career

## Sections

- **Home**: Hero section with introduction and call-to-action
- **Education**: Academic timeline with achievements
- **Skills**: Categorized technical and soft skills
- **Research**: Highlighted research work and publications
- **Experience**: Professional work experience timeline
- **Awards**: Academic and professional recognition
- **Leadership**: Leadership roles and community service
- **Contact**: Contact form and social links

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Components**: Custom UI components inspired by shadcn/ui

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd sujith-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Customization

### Content Updates

The portfolio content is defined in `src/data/portfolio.js`. You can modify this file to update:

- Personal information
- Education details
- Skills and expertise
- Research publications
- Work experience
- Awards and achievements
- Contact information

### Styling

- Colors and theme can be customized in `tailwind.config.js`
- Component styles are in individual component files
- Global styles are in `src/index.css`

### Adding New Sections

1. Create a new page component in `src/pages/`
2. Add the route to `src/App.jsx`
3. Update the navigation in `src/components/layout/Header.jsx`

## Deployment

This project is configured for deployment on:

- **Vercel**: Connect your GitHub repository to Vercel
- **Netlify**: Drag and drop the `dist` folder after building
- **Custom Domain**: Update the domain configuration in the deployment settings

## File Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Timeline.jsx
│   │   ├── Cards.jsx
│   │   ├── Grid.jsx
│   │   ├── List.jsx
│   │   ├── ContactForm.jsx
│   │   └── ContactLinks.jsx
│   └── ui/
│       ├── Button.jsx
│       ├── Card.jsx
│       └── Input.jsx
├── data/
│   └── portfolio.js
├── lib/
│   └── utils.js
├── pages/
│   ├── Home.jsx
│   ├── Education.jsx
│   ├── Skills.jsx
│   ├── Research.jsx
│   ├── Experience.jsx
│   ├── Awards.jsx
│   ├── Leadership.jsx
│   └── Contact.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Contributing

Feel free to fork this project and customize it for your own portfolio. If you find any bugs or have suggestions for improvements, please open an issue.

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using React and Tailwind CSS