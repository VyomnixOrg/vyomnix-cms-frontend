import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f7f3] px-6 py-16 text-[#18372f]">
      <div className="w-full max-w-3xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#547a68]">Vyomnix CMS</p>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">One place to manage content. A website to see it live.</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-[#53685d]">Explore three public website designs. Each one reads its own published content, notices, and contact messages from the CMS.</p>
        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          <Link href="/demo-school" className="group rounded-2xl bg-[#173e32] p-6 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
            <span className="text-sm text-[#b9d5c3]">Public website</span>
            <strong className="mt-3 block text-2xl">View Demo School <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">↗</span></strong>
            <span className="mt-2 block text-sm leading-6 text-[#d4e4d8]">See the About page, published notices, and contact form.</span>
          </Link>
          <Link href="/demo-restaurant" className="group rounded-2xl bg-[#5a3428] p-6 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
            <span className="text-sm text-[#ead2bd]">Restaurant website</span>
            <strong className="mt-3 block text-2xl">View Restaurant Demo <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">↗</span></strong>
            <span className="mt-2 block text-sm leading-6 text-[#f1e1d5]">Explore menu items, updates, testimonials, and contact.</span>
          </Link>
          <Link href="/demo-clothing-store" className="group rounded-2xl bg-[#31594a] p-6 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
            <span className="text-sm text-[#c5dfd1]">Clothing store website</span>
            <strong className="mt-3 block text-2xl">View Clothing Demo <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">↗</span></strong>
            <span className="mt-2 block text-sm leading-6 text-[#d7e7dc]">See products, gallery, updates, and enquiries.</span>
          </Link>
          <Link href="/login" className="group rounded-2xl border border-[#cddbd0] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <span className="text-sm text-[#66806e]">Staff workspace</span>
            <strong className="mt-3 block text-2xl">Open CMS Admin <span aria-hidden="true" className="inline-block transition group-hover:translate-x-1">↗</span></strong>
            <span className="mt-2 block text-sm leading-6 text-[#53685d]">Edit drafts and publish changes to the demo website.</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
