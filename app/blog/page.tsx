import Link from 'next/link';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Engineering Blog | Dimie Egberipou',
  description: 'Thoughts on frontend architecture, Next.js, React migrations, and building for production.',
};

const posts = [
  {
    title: "Building the Blog: How I Added MDX to My Next.js Portfolio",
    description: "Why I'm moving from hardcoded React components to MDX for writing technical blog posts.",
    date: "December 10, 2026",
    url: "/blog/building-a-blog-with-mdx",
  },
  {
    title: "My Portfolio Was Invisible to Bing. Here's How Next.js Fixed It.",
    description: "Migrating a React Portfolio from Vite to Next.js: Why, How, and What Broke.",
    date: "December 5, 2026",
    url: "/blog/vite-to-nextjs-migration",
  },
];

export default function BlogIndex() {
  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white pb-24">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
          >
            <FiArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 pt-16">
        <div className="mb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-slate-900 dark:text-white mb-4">
            Engineering Blog
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Thoughts on frontend architecture, Next.js, React migrations, and building for production.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {posts.map((post) => (
            <Link 
              key={post.url} 
              href={post.url}
              className="group block rounded-2xl border border-slate-200 p-8 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-slate-600 dark:hover:bg-slate-900"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-900 dark:text-white group-hover:text-slate-700 dark:group-hover:text-slate-300 transition">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">
                    {post.description}
                  </p>
                  <div className="mt-4 text-sm text-slate-500 dark:text-slate-500">
                    {post.date}
                  </div>
                </div>
                <div className="hidden md:flex shrink-0 h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-900 transition group-hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:group-hover:bg-slate-700">
                  <FiArrowRight />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}