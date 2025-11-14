import Head from 'next/head'

export default function Contact() {
  return (
    <div>
      <Head>
        <title>Contact — ReBrand</title>
      </Head>
      <main className='max-w-3xl mx-auto p-6'>
        <h1 className='text-2xl font-bold mb-4'>Contact</h1>
        <p className='mb-4 text-gray-600'>This demo includes a simple contact form (no backend). To connect forms to a CMS, use Strapi or Firebase functions.</p>
        <form onSubmit={(e)=>{ e.preventDefault(); alert('Form submit simulated')}} className='space-y-3 bg-white p-6 rounded shadow'>
          <input placeholder='Full name' className='w-full border px-3 py-2 rounded' />
          <input placeholder='Email' className='w-full border px-3 py-2 rounded' />
          <textarea placeholder='Message' className='w-full border px-3 py-2 rounded' />
          <button className='px-4 py-2 bg-indigo-600 text-white rounded'>Send</button>
        </form>
      </main>
    </div>
  )
}