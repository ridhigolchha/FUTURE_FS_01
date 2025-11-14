// Simple mock API for order saving (for demo only)
export default function handler(req, res) {
  if (req.method === 'POST') {
    // In production, save to a DB like Firestore or Strapi
    return res.status(200).json({ ok: true, id: 'mock_' + Date.now() })
  }
  res.status(405).json({ error: 'Method not allowed' })
}