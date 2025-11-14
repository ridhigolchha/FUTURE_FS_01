import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/Header'
import Features from '../components/Features'

export default function Home() {
  return (
    <div>
      <Head>
        <title>ReBrand — Modernized Website</title>
        <meta name="description" content="AI-inspired rebrand and modern design" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="ReBrand Studio" />
        <meta name="keywords" content="rebrand, AI, modern UI, Tailwind, Next.js" />
        <link rel="icon" href="/assets/logo.svg" />
      </Head>

      <Header />

      <main className="max-w-6xl mx-auto p-6">
        {/* Hero */}
        <section className="grid lg:grid-cols-2 gap-8 items-center py-12">
          <div>
            <h1 className="text-4xl font-extrabold mb-4">Rebrand with AI-driven design</h1>
            <p className="text-gray-600 mb-6">
              A modern UI & UX inspired by current design trends. AI-generated logo, color scheme,
              and imagery are included as examples.
            </p>

            {/* Link: no inner <a> */}
            <Link
              href="#features"
              className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-md"
            >
              Explore Features
            </Link>
          </div>

          <div className="rounded-lg overflow-hidden shadow-lg">
            <img
              src="https://picsum.photos/seed/hero/1200/800"
              alt="Hero"
              className="w-full h-80 object-cover"
            />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-8">
          <Features />
        </section>

        {/* Branding assets */}
        <section id="assets" className="py-12">
          <h2 className="text-2xl font-bold mb-4">AI-generated branding assets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded shadow">
              <img src="/assets/logo.svg" alt="Logo" className="w-full h-20 object-contain" />
              <p className="mt-2 text-sm text-gray-500">Primary logo (SVG)</p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <div
                className="h-20 flex items-center justify-center text-white"
                style={{ background: '#06b6d4' }}
              >
                Primary color
              </div>
              <p className="mt-2 text-sm text-gray-500">Color: #06B6D4</p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <img src="https://picsum.photos/seed/brand1/600/400" className="w-full h-20 object-cover" />
              <p className="mt-2 text-sm text-gray-500">Sample hero image</p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <img src="https://picsum.photos/seed/brand2/600/400" className="w-full h-20 object-cover" />
              <p className="mt-2 text-sm text-gray-500">Sample product image</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto p-6 text-center text-sm text-gray-500">
          © ReBrand Studio — Demo
        </div>
      </footer>
    </div>
  )
}
