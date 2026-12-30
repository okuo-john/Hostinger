# Hostinger Website Landing Page

A responsive website landing page inspired by Hostinger, built with React and modern frontend development tools. The project recreates key sections of a web hosting company's homepage, focusing on component-based development, navigation, visual presentation, and reusable UI elements.

## Overview

This project is a frontend recreation of a Hostinger-style website hosting homepage. It presents hosting services, domain search, website-building solutions, customer testimonials, promotional content, and company information through a structured landing-page layout.

The project was developed to practise building modern interfaces with React, organising components, styling individual sections, and working with frontend libraries.

## Features

- **Navigation bar:** Includes Services and Explore dropdown menus.
- **Domain search interface:** Provides an input field and search button for domain-related interaction.
- **Hero section:** Features a promotional background video and call-to-action.
- **Pricing section:** Displays hosting and website-building promotional cards.
- **Customer testimonials:** Presents customer reviews and ratings.
- **Promotional content:** Includes a video-based website-building section.
- **Footer:** Organises hosting, domain, tools, company, and support information.
- **Reusable components:** Separates the homepage into manageable React components.

## Technology Stack

- React 19
- JavaScript
- Vite
- React Router DOM
- CSS
- Lucide React
- React Icons

## Project Structure

```text
Hostinger/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchSection.jsx
│   │   ├── VideoHeroSection.jsx
│   │   ├── FirstSection.jsx
│   │   ├── SecondSection.jsx
│   │   ├── ThirdSection.jsx
│   │   ├── ForthSection.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── servicesMenu.js
│   │   └── exploreMenu.js
│   ├── pages/
│   │   └── Home.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/okuo-john/Hostinger.git
```

2. Navigate into the project directory:

```bash
cd Hostinger
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

### Build for Production

```bash
npm run build
```

## Learning Objectives

This project provided practical experience with:

- Building reusable React components.
- Organising a multi-section website.
- Managing dropdown navigation with React state.
- Working with external icon libraries.
- Integrating video and image assets.
- Applying CSS to create a structured landing page.
- Using Vite for frontend development.

## Project Status

This is a frontend practice and website recreation project. Some buttons and links are visual demonstrations and do not currently connect to production hosting or domain-search services.

## Author

**Okuo John**

GitHub: [@okuo-john](https://github.com/okuo-john)
