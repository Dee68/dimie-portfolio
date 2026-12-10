import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';

export const metadata = {
  title: "Building the Blog: How I Added MDX to My Next.js Portfolio",
  description: "Why I'm moving from hardcoded React components to MDX for writing technical blog posts.",
  openGraph: {
    title: "Building the Blog: How I Added MDX to My Next.js Portfolio",
    description: "Why I'm moving from hardcoded React components to MDX for writing technical blog posts.",
    type: "article",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Building a Blog with MDX",
      },
    ],
  },
};

export default function BlogPost() {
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

      {/* Article Content */}
      <article className="mx-auto max-w-3xl px-6 pt-16">
        
        {/* Title & Meta */}
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400" id='home'>
            Engineering
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-slate-900 dark:text-white">
            Building the Blog: How I Added MDX to My Next.js Portfolio
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            Why I'm moving from hardcoded React components to MDX for writing technical blog posts.
          </p>
          <div className="mt-6 text-sm text-slate-500 dark:text-slate-500">
            Published December 10, 2026 · 5 min read
          </div>
        </div>

        {/* Prose Content */}
        <div className="space-y-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
          
          <p>
            In my <Link href="/blog/vite-to-nextjs-migration" className="text-slate-900 dark:text-white underline underline-offset-4 hover:text-slate-600 dark:hover:text-slate-300">previous post</Link>, I wrote about migrating my portfolio from Vite to Next.js. I wrote that entire post directly into a React file — specifically, <code>app/blog/vite-to-nextjs-migration/page.tsx</code>. 
          </p>
          <p>
            It worked. The SEO was great, the page loaded instantly, and I had full control over every heading and paragraph. But writing 2,000 words inside a React component felt wrong. 
          </p>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">The Problem with Hardcoding Content</h2>
          <p>
            When you write content directly in JSX, you have to wrap every paragraph in a <code>&lt;p&gt;</code> tag. Every code block needs a custom <code>&lt;pre&gt;&lt;code&gt;</code> component. Every heading needs to be manually styled.
          </p>
          <p>
            More importantly, it breaks the workflow. As a developer, I want to use Markdown. I want to type <code>## Heading 2</code> and have it render as an H2. I want to type three backticks and get a code block with syntax highlighting. 
          </p>
          <p>
            This is where <strong>MDX</strong> comes in. MDX is a superset of Markdown that allows you to write standard Markdown, but also embed React components directly inside the text. 
          </p>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">The Solution: A Dynamic Route</h2>
          <p>
            Instead of creating a new <code>page.tsx</code> file for every blog post, we change the architecture. We create a single dynamic route using square brackets: <code>app/blog/[slug]/page.tsx</code>.
          </p>
          <p>
            In Next.js App Router, this tells the framework: "If someone visits <code>/blog/any-post-name</code>, look up the file that matches that name and render it."
          </p>
          <p>
            Here is how we set up the MDX reader:
          </p>
          
          <pre className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl overflow-x-auto text-sm">
            <code>{`// app/blog/[slug]/page.tsx
              import fs from 'fs';
              import path from 'path';
              import matter from 'gray-matter';
              import { compileMDX } from 'next-mdx-remote/rsc';

              export default async function BlogPost({ params }) {
                const filePath = path.join(process.cwd(), 'content/blog', \`\${params.slug}.mdx\`);
                const fileContent = fs.readFileSync(filePath, 'utf8');
                
                const { content, frontmatter } = await compileMDX({
                  source: fileContent,
                  options: { parseFrontmatter: true }
                });

                return (
                  <article>
                    <h1>{frontmatter.title}</h1>
                    {content}
                  </article>
                );
              }`}
            </code>
          </pre>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">Why MDX is Powerful</h2>
          <p>
            The biggest benefit of MDX is that you aren't limited to standard Markdown elements. If you want to embed a live CodeSandbox, or a complex interactive chart, you can just import a React component and drop it right in the middle of a sentence.
          </p>
          <p>
            It keeps the content clean and the code separate, which makes it much easier to maintain as the blog grows.
          </p>

          <div className="mt-12 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">TL;DR</h3>
            <p className="text-base">
              Writing blog posts directly in React is great for one-off technical writeups. But if you want to scale, MDX is the way to go. It gives you the speed of Markdown with the power of React components.
            </p>
          </div>

          <p className="mt-12 text-center text-slate-500 dark:text-slate-500 italic">
            Next up: setting up syntax highlighting for code blocks using Rehype Pretty Code.
          </p>

        </div>
      </article>
    </main>
  );
}