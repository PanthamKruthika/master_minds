# Master Minds Solutions – Computer Education Website

A modern, professional, responsive static website for **Master Minds Solutions – Computer Education** (Maheshwaram).  
Built with **HTML5, CSS3, and Vanilla JavaScript** only (no frameworks, no backend).

## Project Overview

This single-page website showcases the institute's brand, courses, and contact information. It is designed to be clean, premium, and easy to maintain. All images use **dummy placeholder URLs** so you can replace them with real institute photos later.

## Features

- **Responsive layout** for desktop, tablet, and mobile
- **Sticky navigation bar** with active-section highlighting
- **Mobile hamburger menu**
- **Smooth scrolling** navigation
- **Hero section** with split layout and "New Batch Started" badge
- **About section** with institute highlights
- **Courses section** with 10 course cards and a **JavaScript-powered course details modal**
- **Why Choose Us** feature cards
- **New Batch announcement banner**
- **Contact section** with real institute details, clickable phone links, WhatsApp link, and a map embed
- **Enquiry form** (Name, Phone, Course) with client-side validation that opens WhatsApp with a prefilled message
- **Floating WhatsApp button**
- **Back-to-top button**
- **Scroll reveal animations**
- **Accessibility-friendly** markup (labels, ARIA attributes, keyboard support, Escape to close modal/menu)

## Tech Stack

- **HTML5** – semantic structure
- **CSS3** – custom styling, layout, animations, responsive design
- **Vanilla JavaScript** – interactivity and form handling
- **Google Fonts** – Poppins (body) and Oswald (headings)
- **Font Awesome** (CDN) – icons

No React, Angular, Vue, Bootstrap, Tailwind, database, or server-side code is used.

## Folder Structure

```text
master-minds-website/
│
├── index.html          # Main single-page website
│
├── css/
│   └── style.css       # All styles (organized by section)
│
├── js/
│   └── script.js       # All interactivity
│
├── assets/
│   ├── images/         # Place your real images here (optional)
│   └── icons/          # Place custom icons here (optional)
│
└── README.md           # Project documentation
```

## How to Run

1. Download or copy the `master-minds-website` folder.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).
3. No build step or server is required.

**Tip:** For the best local development experience, you can use a simple local server (e.g., VS Code "Live Server"), but it is not required.

## Replacing Placeholder Images

All images currently use `https://placehold.co/...` dummy URLs so they are easy to find and replace.

### Where to replace them

1. Open `index.html`.
2. Search for `https://placehold.co/`.
3. Replace each URL with your real image path or URL.

### Recommended replacements

- **Logo** (navbar & footer):  
  `https://placehold.co/180x70?text=MASTER+MINDS+LOGO`  
  → Replace with your logo file, e.g. `assets/images/logo.png`

- **Hero image**:  
  `https://placehold.co/750x550?text=Computer+Training+Classroom`

- **About image**:  
  `https://placehold.co/600x420?text=Computer+Education+Institute`

- **New batch banner image**:  
  `https://placehold.co/700x350?text=New+Batch+Started`

### Example

```html
<!-- Before -->
<img src="https://placehold.co/180x70?text=MASTER+MINDS+LOGO" alt="Master Minds Solutions logo">

<!-- After -->
<img src="assets/images/logo.png" alt="Master Minds Solutions logo">
```

> Keep the `alt` text meaningful for accessibility.

## Customizing Content

- **Institute details (address/phones):** Edit the Contact section and Footer in `index.html`.
- **Courses:** Update the course cards in `index.html` and the matching course details in `js/script.js` (the `courseDetails` object).
- **WhatsApp number:** Update the `WHATSAPP_NUMBER` constant in `js/script.js` and the WhatsApp links in `index.html`.
- **Colors/fonts:** Adjust CSS variables at the top of `css/style.css`.

## Contact Form Behavior (Important)

The enquiry form is **front-end only**. It:
- Validates the visitor's name, phone number, and selected course
- Opens WhatsApp with a prefilled enquiry message

It **does not** save data to a database or send emails (no backend is included).

## Browser Support

Works in all modern browsers:
- Google Chrome (latest)
- Microsoft Edge (latest)
- Mozilla Firefox (latest)
- Safari (latest)

## Credits

- **Fonts:** [Google Fonts](https://fonts.google.com/) (Poppins, Oswald)
- **Icons:** [Font Awesome](https://fontawesome.com/)
- **Placeholders:** [placehold.co](https://placehold.co/)

---

**Master Minds Solutions – Computer Education**  
Maheshwaram Main Chourastha, Opposite Jewellery Shops, First Floor, Maheshwaram.  
Phone: 6300314023 / 9398830113
# master_minds
