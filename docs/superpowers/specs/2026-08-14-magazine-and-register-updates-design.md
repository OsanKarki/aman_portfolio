# Design Spec: Magazine Integration & Register Page Wording Updates

**Date**: 2026-08-14  
**Author**: Antigravity AI  
**Status**: Draft  

---

## 1. Objectives

1. Update the **Register Page** wording from "Inquiry" to "Registration" across page titles, headings, success notifications, and submission buttons.
2. Integrate a new **Magazine** tab into the site's top header navigation and bottom footer.
3. Build a scalable, data-driven **Magazine** feature allowing multiple articles to be added and rendered dynamically.
4. Add Aman Adhikari's first article, *"The Digital Canvas: Rethinking YouTube and the Dancer’s Dilemma"*, complete with a cinematic generated cover photo.

---

## 2. Register Page Updates

To align the vocabulary on the registration flow, the following replacements will be made in `apps/web/src/pages/RegisterPage.jsx`:

*   **Helmet Title**: Change from `<title>Private Coaching Inquiry | The Dance Director</title>` to `<title>Private Coaching Registration | The Dance Director</title>`.
*   **Headline**: Change `text="Private Coaching *Inquiry*"` to `text="Private Coaching *Registration*"`.
*   **Form Success Screen**: Change the text from:
    > "We’ve got your inquiry. Aman Adhikari and team will review your vision..."
    to:
    > "We’ve got your registration. Aman Adhikari and team will review your vision..."
*   **Submit Button Label**: Change `SUBMIT INQUIRY` to `SUBMIT REGISTRATION`.
*   **Form Submission Success Toast**: Change from `Registration submitted successfully` to `Registration submitted successfully` (kept consistent).

---

## 3. Navigation Updates

A new route and navigation tab for `/magazine` will be inserted in both the top navigation bar and footer list of links.

### Header Navigation (`src/components/Header.jsx`)
Insert the "Magazine" page between "Work of Art" and "Register":
```javascript
const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Work of Art', path: '/work-of-art' },
  { name: 'Magazine', path: '/magazine' },
  { name: 'Register', path: '/register' },
];
```

### Footer Links (`src/components/Footer.jsx`)
Insert the "Magazine" page between "Work of Art" and "Register":
```javascript
const pages = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Work of Art', path: '/work-of-art' },
  { name: 'Magazine', path: '/magazine' },
  { name: 'Register', path: '/register' },
];
```

---

## 4. Magazine Data Model (`src/data/articles.js`)

We will introduce a data-driven model for articles to support easy scaling. Each article will have:
*   `id`: URL-safe slug (e.g., `'the-digital-canvas'`)
*   `title`: The full title of the article
*   `author`: The author name (e.g., `'Aman Adhikari'`)
*   `publishDate`: Formatted date string
*   `readTime`: Estimated reading time
*   `summary`: Excerpt shown on the card lists
*   `coverImage`: Public path to the cover image
*   `content`: Array of paragraphs (for simple paragraph rendering) or markdown-compatible segments

### Initial Article Content
The first article:
*   **Title**: *The Digital Canvas: Rethinking YouTube and the Dancer’s Dilemma*
*   **Author**: *Aman Adhikari*
*   **Cover Image**: `/magazine/digital-canvas.jpg`
*   **Summary**: *"Dancers lose years of revenue to copyright claims. Here is why we must transition from looking at YouTube as a payroll department to treating it as a global cinematic portfolio."*

---

## 5. Routing & Page Architecture

We will register two new routes in `src/App.jsx`:

1.  `/magazine` -> Renders `<MagazinePage />`
2.  `/magazine/:id` -> Renders `<ArticlePage />`

### Magazine Page Component (`src/pages/MagazinePage.jsx`)
*   **Header Section**: Uses the site's design style, leading with a `<KineticHeadline text="The *Magazine*" />`.
*   **Grid List**: A responsive CSS grid layout (1 column on mobile, 2/3 on desktop) listing all available articles as cards.
*   **Article Card**:
    *   Framer Motion hover animations (scaling and hover states).
    *   Displays the cover photo with high contrast framing.
    *   Shows metadata (Date, Read Time, Title, Summary, and a "Read Article" link).

### Article Detail Component (`src/pages/ArticlePage.jsx`)
*   **Layout**: Centered, readable layout (`max-w-3xl mx-auto`).
*   **Header**: Displays a large cover image, back button to `/magazine`, title, author, and date.
*   **Body Content**: Renders each paragraph with balanced typography (`leading-relaxed text-lg mb-6 text-foreground/90`).
*   **Transitions**: Smooth Framer Motion entry states.

---

## 6. Implementation Checklist

- [ ] Copy the generated cover image `digital_canvas.jpg` into `apps/web/public/magazine/digital-canvas.jpg`.
- [ ] Create `apps/web/src/data/articles.js` with the article data.
- [ ] Update `apps/web/src/pages/RegisterPage.jsx` wording.
- [ ] Update navigation links in `apps/web/src/components/Header.jsx` and `apps/web/src/components/Footer.jsx`.
- [ ] Implement `apps/web/src/pages/MagazinePage.jsx`.
- [ ] Implement `apps/web/src/pages/ArticlePage.jsx`.
- [ ] Register new routes in `apps/web/src/App.jsx`.
- [ ] Verify the pages build successfully and display correctly.
