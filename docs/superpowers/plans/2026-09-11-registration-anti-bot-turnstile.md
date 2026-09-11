# Registration Anti-Bot Protection (Cloudflare Turnstile) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement Cloudflare Turnstile bot verification and an off-screen Formspree-compatible `_gotcha` honeypot on the registration form to eliminate bot spam submissions.

**Architecture:** Use `@marsidev/react-turnstile` in the React registration flow on Step 2 to generate a cryptographic `cf-turnstile-response` token, include it in the submission payload, overhaul the honeypot to `_gotcha` with off-screen positioning, and add verification logic to `register.php`.

**Tech Stack:** React 18, Vite, `@marsidev/react-turnstile`, Zod, React Hook Form, PHP.

## Global Constraints

- Must maintain existing form styling, dark theme aesthetic, and accessibility.
- Must not break normal submission flow to Formspree (`site.registrationEndpoint`).
- Site key must default to Cloudflare's public test key `1x00000000000000000000AA` so the form continues working without immediate manual Cloudflare account setup.
- Honeypot field must use `_gotcha` name and off-screen styles (`position: absolute; left: -9999px; opacity: 0; pointer-events: none`).

---

### Task 1: Install `@marsidev/react-turnstile` and Configure Site Key

**Files:**
- Modify: `apps/web/package.json`
- Modify: `apps/web/src/data/site.js:35-40`

**Interfaces:**
- Produces: `site.turnstileSiteKey` exported from `apps/web/src/data/site.js`
- Produces: `Turnstile` component importable from `@marsidev/react-turnstile`

- [ ] **Step 1: Install `@marsidev/react-turnstile`**

Run:
```bash
npm install @marsidev/react-turnstile --workspace=web
```
Expected: Package installed successfully.

- [ ] **Step 2: Add `turnstileSiteKey` to `site.js`**

Modify `apps/web/src/data/site.js` around line 38 to add the configuration key:
```javascript
  /**
   * Cloudflare Turnstile public site key.
   * Defaults to Cloudflare's official "always passes" test key if not set in environment.
   */
  turnstileSiteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY || '1x00000000000000000000AA',
```

- [ ] **Step 3: Verify import and build check**

Run:
```bash
npm run build --prefix apps/web
```
Expected: Build passes without errors.

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json apps/web/package.json apps/web/src/data/site.js
git commit -m "feat: install react-turnstile and configure turnstileSiteKey"
```

---

### Task 2: Update `RegisterPage.jsx` with Turnstile & `_gotcha` Honeypot

**Files:**
- Modify: `apps/web/src/pages/RegisterPage.jsx`

**Interfaces:**
- Consumes: `site.turnstileSiteKey` from `apps/web/src/data/site.js`
- Consumes: `Turnstile` from `@marsidev/react-turnstile`
- Produces: Form payload with `cf-turnstile-response` and empty `_gotcha`

- [ ] **Step 1: Update schema and state in `RegisterPage.jsx`**

1. Import `useRef` and `Turnstile`:
```javascript
import React, { useState, useRef } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
```

2. Update `formSchema`:
Replace `website: z.string().optional()` with:
```javascript
  _gotcha: z.string().optional(), // Honeypot for Formspree
```

3. Update default values in `useForm`:
Replace `website: ''` with:
```javascript
  _gotcha: '',
```

4. Add `turnstileToken` state and ref in `RegisterPage`:
```javascript
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileRef = useRef(null);
```

- [ ] **Step 2: Update `onSubmit` and error handling**

Update `onSubmit` in `RegisterPage.jsx` to include `cf-turnstile-response` and reset Turnstile on error:
```javascript
  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      if (!site.registrationEndpoint) throw new Error('offline');

      const payload = {
        ...data,
        'cf-turnstile-response': turnstileToken,
      };

      const response = await fetch(site.registrationEndpoint, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error || 'Something went wrong on our end.');
      }

      setDone(true);
      toast.success('Registration submitted successfully');
    } catch (error) {
      turnstileRef.current?.reset();
      setTurnstileToken('');
      toast.error(
        error.message === 'offline'
          ? `Registrations are closed right now — please email ${site.contact.email}.`
          : `${error.message} You can also email ${site.contact.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };
```

- [ ] **Step 3: Replace Honeypot with off-screen `_gotcha` field**

Replace the current honeypot input in `RegisterPage.jsx`:
```jsx
{/* Honeypot. Off-screen positioning so bots that detect display:none still fill it, while humans never see it. */}
<input
  type="text"
  tabIndex={-1}
  autoComplete="off"
  aria-hidden="true"
  style={{
    position: 'absolute',
    left: '-9999px',
    top: 0,
    width: '1px',
    height: '1px',
    opacity: 0,
    pointerEvents: 'none',
  }}
  {...register('_gotcha')}
/>
```

- [ ] **Step 4: Render Turnstile widget on Step 2 above Submit button**

In Step 2 (inside `{step === 1 && ( ... )}`), render the Turnstile component directly before the navigation buttons:
```jsx
<div className="flex justify-center my-4">
  <Turnstile
    ref={turnstileRef}
    siteKey={site.turnstileSiteKey}
    options={{
      theme: 'dark',
      action: 'register',
    }}
    onSuccess={(token) => setTurnstileToken(token)}
    onExpire={() => setTurnstileToken('')}
    onError={() => {
      setTurnstileToken('');
      toast.error('Bot verification could not be loaded. Please refresh.');
    }}
  />
</div>
```

And update the submit button to disable if `!turnstileToken`:
```jsx
<Button
  type="submit"
  disabled={isSubmitting || !turnstileToken}
  className="btn-accent px-8"
>
```

- [ ] **Step 5: Run lint and build to verify changes**

Run:
```bash
npm run lint --prefix apps/web && npm run build --prefix apps/web
```
Expected: Zero lint errors, build succeeds cleanly.

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/pages/RegisterPage.jsx
git commit -m "feat: integrate Turnstile widget and off-screen _gotcha honeypot in RegisterPage"
```

---

### Task 3: Update `public/api/register.php` for `_gotcha` and Turnstile

**Files:**
- Modify: `apps/web/public/api/register.php:50-65`

**Interfaces:**
- Consumes: `$data['_gotcha']`, `$data['cf-turnstile-response']`
- Produces: JSON response `{ "ok": true }` or 403 error on bot failure

- [ ] **Step 1: Update honeypot and add Turnstile check in `register.php`**

Replace:
```php
$honeypot = clean($data['website'] ?? '');
if ($honeypot !== '') {
    echo json_encode(['ok' => true]);
    exit;
}
```
With:
```php
// Honeypot check (_gotcha or legacy website field)
$honeypot = clean($data['_gotcha'] ?? $data['website'] ?? '');
if ($honeypot !== '') {
    // Silent acceptance so bots do not retry with different parameters
    echo json_encode(['ok' => true]);
    exit;
}

// Optional Turnstile verification if secret key is present
$turnstileToken = clean($data['cf-turnstile-response'] ?? '');
$turnstileSecret = getenv('CF_TURNSTILE_SECRET_KEY') ?: '';
if ($turnstileSecret !== '') {
    if ($turnstileToken === '') {
        fail(403, 'Bot verification required.');
    }

    $ch = curl_init('https://challenges.cloudflare.com/turnstile/v0/siteverify');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query([
        'secret'   => $turnstileSecret,
        'response' => $turnstileToken,
        'remoteip' => $_SERVER['REMOTE_ADDR'] ?? '',
    ]));
    $res = curl_exec($ch);
    curl_close($ch);

    $verify = json_decode($res, true);
    if (!($verify['success'] ?? false)) {
        fail(403, 'Bot verification failed.');
    }
}
```

- [ ] **Step 2: Syntax check PHP file**

Run:
```bash
php -l apps/web/public/api/register.php
```
Expected: `No syntax errors detected in apps/web/public/api/register.php`

- [ ] **Step 3: Commit**

```bash
git add apps/web/public/api/register.php
git commit -m "feat: add _gotcha honeypot and Turnstile verification to register.php"
```

---

### Task 4: End-to-End Build & Validation Check

**Files:**
- None (Verification task)

- [ ] **Step 1: Run full repository build**

Run:
```bash
npm run build
```
Expected: Vite build succeeds, generating dist files cleanly.

- [ ] **Step 2: Run linter across codebase**

Run:
```bash
npm run lint
```
Expected: Linter completes with zero errors.

- [ ] **Step 3: Verify git status is clean**

Run:
```bash
git status
```
Expected: Working tree clean, all commits created.
