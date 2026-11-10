# Vyomnix CMS web admin

The web admin provides sign-in, a dashboard, content type definitions, and draft and publish controls for entries.

Start the backend first using its README. Then run:

```bash
npm install
npm run dev
```

Open http://localhost:3000/login and sign in with the admin account created by the backend's one-time setup command. The browser uses same-origin `/api`, `/graphql`, and `/public` URLs so uploads and images work when the site is opened from another device. Set `CMS_API_INTERNAL_URL` to the backend origin reachable by the Next.js server (the Docker development stack uses `http://api:5000`). When running Next.js directly, it defaults to `http://localhost:5000`.

Open **Website content** to add ready-made sections: About us, Message from the head, Staff, Testimonials, Contact details, Programs & services, Frequently asked questions, and Gallery. Add only the sections a site needs. Open a section to add entries, upload images or choose from the media library, preview and remove selections, save drafts, and publish. Images must be JPEG, PNG, WebP, GIF, or AVIF and at most 10 MB each. Saving a draft leaves the previous published version live until you publish again. The custom section builder is under **Advanced** for other website needs.

The editor warns about unsaved changes and rejects a save if another editor changed the entry first. Use **Reload latest** to inspect the current version. Published history can be restored into a draft and reviewed before republishing.

Open **Notices** to draft announcements, attach images, and manually publish them to the public notices API. Published revisions can be restored into a draft. Open **Inbox** to review website contact messages, mark them new/read/resolved, add private staff notes, or delete them. The dashboard shows the number of new contacts.

After an existing admin is granted the superadmin role using the backend's `admin:grant-superadmin` command, sign out and back in. **Admins & tenants** appears in the navigation. Superadmins can search and filter admin accounts and create a tenant admin for an existing or new tenant. Ordinary admins cannot access those API operations. The newly created password is displayed only in the creation confirmation; copy it and share it securely.

## Public demo website

Open http://localhost:3000/demo-school to see the Demo School website. Its About section, head's message, staff, testimonials, contact details, programs, FAQ, and gallery read the published entries for tenant `demo-school`; sections with no published entries stay hidden. Notices come from the public notices API. The contact form sends messages to that tenant's Inbox. Save and publish an edit in the admin panel, then refresh the demo page to see the new published content. The home page at http://localhost:3000 links to both the demo website and the admin login.

The demo page fetches public data on every request. The browser loads published images and submits contact messages through the same-origin public proxy. Unpublished images remain private and are only previewed in the admin with an authenticated request.
