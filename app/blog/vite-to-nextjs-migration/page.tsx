import Link from 'next/link';
import { FiArrowLeft} from 'react-icons/fi';
import ThemeToggle from '@/components/ThemeToggle';

export const metadata = {
  title: "My Portfolio Was Invisible to Bing. Here's How Next.js Fixed It",
  description: "Migrating My React Portfolio from Vite to Next.js: Why, How, and What Broke.",
  openGraph: {
    title: "My Portfolio Was Invisible to Bing. Here's How Next.js Fixed It",
    description: "Migrating My React Portfolio from Vite to Next.js: Why, How, and What Broke.",
    type: "article",
    images: [
      {
        url: "/og-image.png", // Or create a specific blog banner image!
        width: 1200,
        height: 630,
        alt: "Vite to Next.js Migration",
      },
    ],
  },
};

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white pb-24">
      {/* Header / Navigation */}
       <section id="home" className="border-b border-slate-200 dark:border-slate-800">
      
                          <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
                          
                          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
      
                          <Link
                              href="/"
                              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                          >
                              <FiArrowLeft size={16} />
                              <span>Back to Portfolio</span>
                          </Link>
      
                              <div className="flex items-center gap-3">
                              <ThemeToggle />
      
                              </div>
      
                          </div>
                          </header>
      
                  </section>
      {/* <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
          >
            <FiArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </header> */}

      {/* Article Content */}
      <article className="mx-auto max-w-3xl px-6 pt-16">
        
        {/* Title & Meta */}
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
            Engineering
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-slate-900 dark:text-white">
            My Portfolio Was Invisible to Bing. Here's How Next.js Fixed It.
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Migrating a React Portfolio from Vite to Next.js: Why, How, and What Broke.
          </p>
          <div className="mt-6 text-sm text-slate-500 dark:text-slate-500">
            Published December 5, 2026 · 8 min read
          </div>
        </div>

        {/* Prose Content */}
        <div className="space-y-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
          
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">1. The Problem</h2>
          <p>
            My portfolio was originally built with Vite and React Router. It was fast, the developer experience was great, and it did exactly what I needed it to do: show my work to anyone who visited the URL.
          </p>
          <p>
            Then I shared the link in a WhatsApp group and realized the preview card was completely blank. No title, no image, no description. Just a raw URL. 
          </p>
          <p>
            I dug into why. A Vite Single Page Application (SPA) renders entirely on the client side. When you view the page source, you don't see your content. You see a blank HTML shell: <code>&lt;div id="root"&gt;&lt;/div&gt;</code>.
          </p>
          <p>
            Google's crawler is smart enough to run JavaScript and eventually see the content. But Bing is less reliable. And social media crawlers (LinkedIn, Twitter, WhatsApp, Slack)? They <strong>don't</strong> run JavaScript. They read the raw HTML. Because my OpenGraph tags were injected client-side, the crawlers saw nothing.
          </p>
          <p>
            I ran Lighthouse. Performance was 98. But SEO was 60. 
          </p>
          <p>
            The fix wasn't to add more meta tags to Vite. The fix was to change how the pages were rendered. I decided to migrate to <strong>Next.js</strong>.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">2. What Actually Changes When You Move to Next.js</h2>
          <p>
            If you're coming from Vite + React Router, the migration is mostly a mental shift. Next.js uses the file system for routing. You don't write <code>&lt;Route&gt;</code> components anymore. You create folders.
          </p>
          
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">Routing</h3>
          <p>
            In Vite, you had a router file. In Next.js, if you want a page at <code>/projects/mybooky</code>, you literally create a folder called <code>mybooky</code> inside a folder called <code>projects</code>, and put a <code>page.tsx</code> file inside it.
          </p>
          <pre className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl overflow-x-auto text-sm">
            <code>{`// Before (Vite + React Router)
import { Link } from 'react-router-dom';
<Link to="/projects/mybooky">View Project</Link>

// After (Next.js)
import Link from 'next/link';
<Link href="/projects/mybooky">View Project</Link>`}</code>
          </pre>

          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">Metadata & SEO</h3>
          <p>
            In Vite, changing the page title meant using a custom <code>useDocumentTitle</code> hook or React Helmet, which manipulated the <code>document.head</code> after the page loaded. Next.js handles this on the server. You just export a <code>metadata</code> object from your page file, and Next.js injects it into the raw HTML.
          </p>
          <pre className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl overflow-x-auto text-sm">
            <code>{`// After (Next.js)
export const metadata = {
  title: 'My Project | Dimie Egberipou',
  description: 'A full-stack platform...',
};`}</code>
          </pre>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">3. The Bugs I Didn't Anticipate</h2>
          <p>
            The migration itself took a few hours. But getting it to build cleanly in production took two days. Here are the five things that broke, and how I fixed them.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">Bug 1: The Turbopack Panic</h3>
          <p>
            <strong>Symptom:</strong> Every time I started the dev server, it crashed with <code>FATAL: An unexpected Turbopack error occurred.</code>
          </p>
          <p>
            <strong>Diagnosis:</strong> Next.js 16 uses Turbopack by default, a new Rust-based bundler. It turns out Turbopack has a bug when compiling Tailwind CSS v4 on Windows, causing a memory panic. 
          </p>
          <p>
            <strong>Fix:</strong> I had to disable Turbopack. But removing the <code>--turbopack</code> flag from <code>package.json</code> wasn't enough. I also had to explicitly remove it from <code>next.config.ts</code>. Once it fell back to Webpack, everything compiled instantly and the panic stopped.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">Bug 2: Tailwind Can't Resolve in Production</h3>
          <p>
            <strong>Symptom:</strong> The local build passed perfectly. But when Vercel tried to deploy, it failed with: <code>Error: Can't resolve 'tailwindcss' in /vercel/path0/.../app</code>.
          </p>
          <p>
            <strong>Diagnosis:</strong> When you install Tailwind v4, the plugin (<code>@tailwindcss/postcss</code>) expects the core package (<code>tailwindcss</code>) to be version 4. However, my package.json had <code>tailwindcss@3</code> installed from the initial scaffold, while the plugin was v4. Local npm silently resolved the peer dependency mismatch, but Vercel's strict <code>npm ci</code> refused to build it.
          </p>
          <p>
            <strong>Fix:</strong> I uninstalled all Tailwind packages, explicitly installed <code>tailwindcss@latest</code> and <code>@tailwindcss/postcss@latest</code> to match, deleted the <code>node_modules</code> and <code>package-lock.json</code>, and did a completely fresh <code>npm install</code>. 
          </p>

          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">Bug 3: The Google Verification Failure</h3>
          <p>
            <strong>Symptom:</strong> Google Search Console refused to verify my site, saying "Verification file was not found."
          </p>
          <p>
            <strong>Diagnosis:</strong> Google gives you a meta tag: <code>&lt;meta name="google-site-verification" content="TOKEN" /&gt;</code>. I pasted the entire tag string into the Next.js <code>metadata</code> object. Next.js generated a broken tag that looked like <code>&lt;meta content="&lt;meta name=..."</code>. Google saw malformed HTML and rejected it.
          </p>
          <p>
            <strong>Fix:</strong> You only paste the token itself (e.g., <code>IxdR6qIJ5...</code>), not the HTML.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">Bug 4: The Recursive Workspace</h3>
          <p>
            <strong>Symptom:</strong> Every build printed a warning: <em>"We detected multiple lockfiles and selected the directory of .../package-lock.json as the root directory."</em>
          </p>
          <p>
            <strong>Diagnosis:</strong> I created the Next.js app inside a subfolder of my old Vite app. Both had a <code>package.json</code>. Next.js didn't know which one was the "real" root, so it kept climbing the directory tree.
          </p>
          <p>
            <strong>Fix:</strong> I had to completely flatten the project. I moved the Next.js files to the root level, deleted all the old Vite folders (<code>src</code>, <code>dist</code>, <code>index.html</code>), and removed the nested folder.
          </p>

          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">Bug 5: ESLint Peer Dependency Conflict</h3>
          <p>
            <strong>Symptom:</strong> npm threw 8 <code>ERESOLVE</code> warnings during installation.
          </p>
          <p>
            <strong>Diagnosis:</strong> Next.js 16 shipped with <code>eslint-config-next</code> which expected ESLint v9. I had accidentally installed ESLint v10.
          </p>
          <p>
            <strong>Fix:</strong> Downgraded to <code>eslint@^9</code> and the warnings disappeared.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">4. The Result</h2>
          <p>
            After pushing to Vercel and letting the Next.js pipeline run, the outcome was exactly what I hoped for:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li><strong>Lighthouse SEO:</strong> jumped from 60 to 97.</li>
            <li><strong>Bing Indexing:</strong> Bing immediately crawled and indexed the site because it could read the raw HTML.</li>
            <li><strong>Social Previews:</strong> LinkedIn, WhatsApp, and Slack now display my custom 1200x630 OpenGraph image with the correct title and description.</li>
            <li><strong>Performance:</strong> Every page is statically prerendered (indicated by the <code>○ Static</code> symbol in the build output). No JavaScript is required just to see the text.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">5. What I'd Do Differently</h2>
          <p>
            If I had to migrate another project, I would:
          </p>
          <ol className="list-decimal pl-6 space-y-2 mt-4">
            <li>Disable Turbopack on day one.</li>
            <li>Delete <code>node_modules</code> and <code>package-lock.json</code> before my first Vercel deploy. Catching dependency issues locally saves debugging a red Vercel build log.</li>
            <li>Create the Next.js app in a completely separate folder, so I don't have to deal with nested lockfiles later.</li>
          </ol>

          <div className="mt-12 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">TL;DR</h3>
            <p className="text-base">
              Next.js isn't just "better SEO." It forces you to make deliberate choices about how pages are rendered, and those choices pay off in production. The migration took two days and taught me more about deployment pipelines, bundlers, and crawlers than a month of tutorials.
            </p>
          </div>

          <p className="mt-12 text-center text-slate-500 dark:text-slate-500 italic">
            Next up: how I built this blog page using MDX and Next.js App Router.
          </p>

        </div>
      </article>
    </main>
  );
}