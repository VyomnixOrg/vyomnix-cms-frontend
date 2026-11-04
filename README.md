# Vyomnix CMS web admin

The web admin provides sign-in, a dashboard, content type definitions, and draft and publish controls for entries.

Start the backend first using its README. Then run:

```bash
npm install
npm run dev
```

Open http://localhost:3000/login and sign in with the admin account created by the backend's one-time setup command. Set `NEXT_PUBLIC_API_URL` to the backend origin if it is not `http://localhost:5000`.

Open **Content** to create a single or collection type and define its fields. Open a type to add entries, upload or select images, save drafts, and publish. Saving a draft leaves the previous published version live until you publish again.

The editor warns about unsaved changes and rejects a save if another editor changed the entry first. Use **Reload latest** to inspect the current version. Published history can be restored into a draft and reviewed before republishing.

Open **Notices** to draft announcements, attach images, and manually publish them to the public notices API. Published revisions can be restored into a draft. Open **Inbox** to review website contact messages, mark them new/read/resolved, add private staff notes, or delete them. The dashboard shows the number of new contacts.
