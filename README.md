# Vinyas web admin

The web admin provides sign-in, a dashboard, content type definitions, and draft and publish controls for entries.

The signed-in **User manual** is available at `/manual` from the desktop sidebar and mobile navigation. It covers workspace and platform roles, publishing, media, notices, inbox, API keys, subscriptions, and troubleshooting.

Start the backend first using its README. Then run:

```bash
npm install
npm run dev
```

Open http://localhost:3000/login and sign in with the admin account created by the backend's one-time setup command. The browser uses same-origin `/api`, `/graphql`, and `/public` URLs so uploads and images work when the site is opened from another device. Set `CMS_API_INTERNAL_URL` to the backend origin reachable by the Next.js server (the Docker development stack uses `http://api:5000`). When running Next.js directly, it defaults to `http://localhost:5000`.

Open **Website content** to add ready-made sections: About us, Message from the head, Staff, Testimonials, Contact details, Programs & services, Frequently asked questions, and Gallery. Add only the sections a site needs. Open a section to add entries, upload images or choose from the media library, preview and remove selections, save drafts, and publish. Images must be JPEG, PNG, WebP, GIF, or AVIF and at most 10 MB each. Saving a draft leaves the previous published version live until you publish again. The custom section builder is under **Advanced** for other website needs.

The editor warns about unsaved changes and rejects a save if another editor changed the entry first. Use **Reload latest** to inspect the current version. Published history can be restored into a draft and reviewed before republishing.

Open **Notices** to draft announcements, attach images, and manually publish them to the public notices API. Published revisions can be restored into a draft. Open **Inbox** to review website contact messages, mark them new/read/resolved, add private staff notes, or delete them. The dashboard shows the number of new contacts.

Create a separate Vinyas platform superadmin with the backend's `admin:setup-superadmin` command. It signs in through the same `/login` page and opens **Admins & tenants** without belonging to a demo tenant. Superadmins can view tenant activity counts, search and filter admins, create tenant admins, change an ordinary admin's password, and change their own password using the current one. A password change signs that account out of its sessions. The new password for another admin is displayed only in the confirmation; copy it and share it securely.

## Public demo website

Open http://localhost:3000/demo-school, http://localhost:3000/demo-restaurant, or http://localhost:3000/demo-clothing-store. Each route reads published content for its exact matching tenant slug. The restaurant uses **Menu items** and the clothing store uses **Products**; both also display published About us, Contact details, Gallery, Testimonials, and Notices. Their contact forms send to the matching tenant inbox. Until real items are published, the two new demos display clearly labeled samples. Create an admin for each exact slug in **Admins & tenants**, sign in as that admin, add the starter sections in **Website content**, and publish entries. Refresh the public page to see changes.

The demo page fetches public data on every request. The browser loads published images and submits contact messages through the same-origin public proxy. Unpublished images remain private and are only previewed in the admin with an authenticated request.

The demo designs include locally hosted illustrative photos so their previews remain complete before editors upload content. Uploaded, published CMS images take priority where available. Photo source links and license notes are in [public/demo-images/CREDITS.md](public/demo-images/CREDITS.md).

The demo pages read specific model API IDs, shown in the **Sections on your demo website** checklist under Content Models. For example, both the restaurant and clothing sites read `about-us`; a custom model with another API ID will not appear in that layout until the website is designed to use it. The checklist links directly to each model and shows whether it has a published entry.

To populate the restaurant and clothing workspaces with sample About us, contact details, menu or products, gallery, testimonials, and a notice, run `scripts/seed-demo-sites.mjs` from the web container with `DEMO_RESTAURANT_PASSWORD` and `DEMO_CLOTHING_PASSWORD` set. The script uses the workspaces' normal admin and asset APIs, skips existing entries, and leaves custom models alone. It can target another API with `CMS_DEMO_API_URL`.

## Password recovery

The sign-in form links to `/forgot-password`. Signed-in admins can also use **Reset my password** in the workspace header. The flow requests an 8-digit email code, validates a new password and confirmation, and returns to sign-in after resetting. It uses `/api/auth/forgot-password` and `/api/auth/reset-password` through the existing API proxy.

Deploy the corresponding backend recovery endpoints and configure its Resend key before releasing this frontend. The requested sender is `Vinyas <no-reply@vinyas.com>`; no mail-provider key belongs in a `NEXT_PUBLIC_*` variable. Configuration and security behavior are documented in `vyomnix-cms-backend/docs/password-recovery.md`.
