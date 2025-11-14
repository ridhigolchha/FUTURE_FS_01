export default function Features() {
  const items = [
    {title: 'Modern UI & UX', desc: 'Responsive layouts, clear hierarchy, and contemporary aesthetics.'},
    {title: 'AI-generated branding', desc: 'Logos, color palettes, and imagery suggested by AI tools.'},
    {title: 'SEO & performance', desc: 'Meta tags, fast images, and best practices included.'},
    {title: 'CMS-ready', desc: 'Ready to connect to Strapi or Firebase for content management.'},
  ]

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {items.map((it) => (
        <div key={it.title} className="bg-white p-6 rounded shadow">
          <h3 className="font-bold mb-2">{it.title}</h3>
          <p className="text-sm text-gray-600">{it.desc}</p>
        </div>
      ))}
    </div>
  )
}