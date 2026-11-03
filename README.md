# Vyomnix CMS web admin

The web admin currently provides sign-in and a dashboard. Client content editing will be added in the next development slice.

Start the backend first using its README. Then run:

```bash
npm install
npm run dev
```

Open http://localhost:3000/login and sign in with the admin account created by the backend's one-time setup command. Set `NEXT_PUBLIC_API_URL` to the backend origin if it is not `http://localhost:5000`.
