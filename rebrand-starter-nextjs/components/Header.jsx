import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        {/* Logo + brand */}
        <Link href="/" className="flex items-center gap-3">
          <img src="/assets/logo.svg" alt="logo" className="h-10" />
          <span className="font-bold">ReBrand</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex gap-4 text-sm text-gray-600">
          <Link href="#features">Features</Link>
          <Link href="#assets">Assets</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* CTA buttons */}
        <div className="flex items-center gap-3">
          <button className="text-sm px-3 py-2 border rounded">Sign in</button>
          <button className="text-sm px-3 py-2 bg-indigo-600 text-white rounded">Get started</button>
        </div>
      </div>
    </header>
  )
}
