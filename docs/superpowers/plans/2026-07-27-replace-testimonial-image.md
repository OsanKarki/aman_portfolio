# Replace Testimonial with Accolades Image Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the single testimonial section (Priya Sharma) on the Home page with the new accolades image asset, and then run the project locally.

**Architecture:** Copy the new image asset to the web public folder and modify the home page JSX structure.

**Tech Stack:** React, Tailwind CSS, Vite

## Global Constraints
- Image asset name: `/accolades.png`
- Image size: Responsive styling with maximum height constraints (`max-h-[400px]`)

---

### Task 1: Copy Image and Update HomePage

**Files:**
- Create: `apps/web/public/accolades.png` (copied from source `/Users/rosesaver/Downloads/Accolades (1) (1).png`)
- Modify: `apps/web/src/pages/HomePage.jsx`

**Interfaces:**
- Consumes: `/Users/rosesaver/Downloads/Accolades (1) (1).png`
- Produces: Webpage displaying accolades instead of Priya Sharma testimonial

- [ ] **Step 1: Copy the file**
  Copy `/Users/rosesaver/Downloads/Accolades (1) (1).png` to `apps/web/public/accolades.png`.
  Command: `cp "/Users/rosesaver/Downloads/Accolades (1) (1).png" "apps/web/public/accolades.png"`

- [ ] **Step 2: Update HomePage.jsx**
  Modify [HomePage.jsx](file:///Users/rosesaver/Downloads/horizons-export-ad3b9746-08f1-49cf-b1f2-1dd6d82ec448/apps/web/src/pages/HomePage.jsx#L246-L273) to display the image.

- [ ] **Step 3: Run the project**
  Command: `npm run dev`
