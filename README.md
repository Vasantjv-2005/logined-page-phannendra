# Login Page (Study Bridge styled)

A modern, responsive login page with a glassmorphism UI, form validation, password toggle, loading state, and a success dialog using the native HTML `dialog` element. Built with plain HTML, CSS, and JavaScript.

## Features
- **Beautiful UI**: Glassmorphism card with animated gradient orbs
- **Responsive**: Works across desktop and mobile
- **Form validation**: Email and password with inline errors
- **Password toggle**: Show/hide password input
- **Loading state**: Spinner and disabled submit during processing
- **Success dialog**: Uses `dialog.showModal()` with alert fallback
- **Accessible**: Labels, `aria-live` errors, focus management

## Tech Stack
- **HTML5**
- **CSS3** (custom styles, no framework)
- **Vanilla JavaScript**
- Google Fonts: Inter

## Project Structure
```
login-page/
├─ index.html      # Markup for the login page and success dialog
├─ styles.css      # Visual styles, animations, and layout
└─ script.js       # Validation, password toggle, dialog logic
```

## Getting Started
1. Clone or download this repository.
2. Open `index.html` directly in your browser to preview.

No build step is required.

## Usage
- Enter a valid email and a password of at least 6 characters.
- Click Log in. A short loading state is shown, then a success dialog appears.

## Customization
- **Branding**: Update the logo text and headings in `index.html` (`.logo`, titles).
- **Colors/Theme**: Tweak CSS variables in `styles.css` under `:root`.
- **Validation rules**: Adjust `validateEmail()` and `validatePassword()` in `script.js`.
- **Authentication**: Replace the `setTimeout` in `script.js` with a real API call.

## Accessibility Notes
- Form fields provide inline, `aria-live` error messaging.
- The success dialog traps focus when open and closes on backdrop click or the Continue button.

## Browser Support
- Modern evergreen browsers. If `HTMLDialogElement` is not supported, an `alert()` fallback is used.

## Deployment
- Static hosting is sufficient (no server needed).
- Options:
  - **GitHub Pages**: Enable Pages in your repo settings (deploy from the `main` branch root).
  - **Any static host**: Upload these three files and serve `index.html`.

## License
This project is provided as-is; add a license if you plan to open-source it.

## Credits
UI inspired by Study Bridge branding (SB) and built by Vasant Jevengekar.
