# Design Spec: Registration Form Anti-Bot Protection (Cloudflare Turnstile)

**Date**: 2026-09-11  
**Author**: Antigravity AI  
**Status**: Approved  

---

## 1. Problem Statement

The public registration page at `/register` is currently receiving automated spam submissions from bots. 

The existing defenses consist only of a simple hidden input field (`website`) with CSS `display: none` (`className="hidden"`). This fails to stop spam for three reasons:
1. **Endpoint Target**: The form endpoint in `src/data/site.js` posts to Formspree (`https://formspree.io/f/xaqrrbvr`). Formspree expects the honeypot field to be named `_gotcha`. Because it was named `website`, Formspree treated it as a regular field and delivered the spam.
2. **Bot Intelligence**: Modern scrapers and headless browsers inspect DOM computed styles and intentionally skip fields that have `display: none` or `aria-hidden="true"`.
3. **Direct POSTs**: Automated scripts can bypass the browser interface entirely by firing HTTP `POST` requests directly to the endpoint without loading the page.

---

## 2. Proposed Solution & Architecture

We will implement a multi-layered defense featuring **Cloudflare Turnstile** as the primary cryptographic barrier, accompanied by an enhanced off-screen **`_gotcha` honeypot** and optional **PHP verification** fallback.

```mermaid
sequenceDiagram
    autonumber
    actor User as Visitor / Bot
    participant UI as RegisterPage (React)
    participant CF as Cloudflare Turnstile
    participant Backend as Formspree / register.php

    User->>UI: Navigates to Step 2 (Goals & Preferences)
    UI->>CF: Mounts Turnstile widget (Site Key)
    alt Legitimate Human
        CF-->>UI: Non-intrusive check passes -> issues cf-turnstile-response token
        User->>UI: Clicks "Submit Registration"
        UI->>Backend: POSTs form data + cf-turnstile-response + empty _gotcha
        Backend->>CF: Validates token with Secret Key
        CF-->>Backend: Token valid
        Backend-->>UI: 200 OK (Email dispatched)
    else Automated Bot / Direct POST
        Note over User,UI: Bot fails telemetry OR fires POST directly without token
        UI->>Backend: POSTs without valid cf-turnstile-response OR fills _gotcha
        Backend-->>UI: 400/403 Rejected (Spam blocked)
    end
```

---

## 3. Detailed Component Specifications

### 3.1. Frontend Integration (`apps/web/src/pages/RegisterPage.jsx`)

1. **Turnstile Widget Component**:
   * Integrate Cloudflare Turnstile via `@marsidev/react-turnstile` (or a lightweight dynamic script loader) into Step 2 of the registration form.
   * Position: Directly above the submit button group on the final step (`goals`).
   * Widget configuration:
     * `siteKey`: Loaded from `site.turnstileSiteKey` (defaults to Cloudflare's always-pass testing key `1x00000000000000000000AA` if not configured).
     * `theme`: `dark` (matching the site's dark aesthetic).
     * `onSuccess`: Stores `cf-turnstile-response` in the React state / form payload.
     * `onError` & `onExpire`: Clears token and displays an informative notification if verification expires.
2. **Form Submission & State**:
   * Block submission or disable submit button until the token is received.
   * In `onSubmit(data)`, include `'cf-turnstile-response': turnstileToken` in the payload sent to `site.registrationEndpoint`.
   * On submission failure, trigger a widget reset so the user can re-submit without refreshing the page.
3. **Honeypot Overhaul**:
   * Rename the honeypot input name from `website` to `_gotcha` in the Zod schema, default values, and JSX.
   * Replace `className="hidden"` with absolute off-screen positioning:
     ```css
     position: absolute;
     left: -9999px;
     width: 1px;
     height: 1px;
     opacity: 0;
     pointer-events: none;
     ```
   * Keeps `tabIndex={-1}` and `autoComplete="off"` to prevent human or screen-reader interaction.

### 3.2. Site Configuration (`apps/web/src/data/site.js`)

Add Turnstile configuration to `site`:
```javascript
export const site = {
  // ...
  turnstileSiteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY || '1x00000000000000000000AA', // Always-passes test key
  // ...
};
```

### 3.3. Formspree Dashboard Setup (User Configuration)

In the Formspree dashboard:
1. Navigate to form `xaqrrbvr` → **Settings** → **Spam Protection**.
2. Select **Cloudflare Turnstile**.
3. Enter the Cloudflare **Secret Key**.
4. Save settings. Formspree will now reject any POST missing a valid `cf-turnstile-response` token.

### 3.4. Self-Hosted PHP Fallback (`apps/web/public/api/register.php`)

To keep `register.php` fully functional if the site ever switches back to self-hosted delivery:
1. Check `$data['_gotcha'] ?? ''`. If not empty, return silent `{ "ok": true }`.
2. Extract `$token = $data['cf-turnstile-response'] ?? ''`.
3. If Turnstile Secret Key is configured:
   * Perform a `curl` POST to `https://challenges.cloudflare.com/turnstile/v0/siteverify` with `secret`, `response`, and `remoteip`.
   * If verification fails, return HTTP 403 `{"ok": false, "error": "Bot verification failed."}`.

---

## 4. Testing & Validation Plan

1. **Unit / Integration Testing**:
   * Verify with Cloudflare's official testing keys:
     * `1x00000000000000000000AA` (Always passes)
     * `2x00000000000000000000AB` (Always blocks / challenges)
   * Verify that `_gotcha` remains empty during human registration.
   * Verify that filling `_gotcha` triggers silent discarding.
2. **UX Testing**:
   * Confirm dark theme styling matches site design.
   * Confirm mobile responsiveness on phone screens.
   * Confirm step navigation (Back / Next) preserves the acquired token smoothly.
