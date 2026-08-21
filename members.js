// Vercel serverless function — /api/members
// Handles GET/POST/PUT/DELETE for gym members, persisted in Vercel KV
// so data survives refreshes and is shared across everyone who opens the site.
//
// Setup (one-time, in Vercel dashboard):
//   1. Open your project → Storage tab → Create Database → KV → Connect to project.
//      This automatically adds the KV_* environment variables — no manual config needed.
//   2. Redeploy. That's it — this file will start reading/writing real data.

const { kv } = require('@vercel/kv');

const DEFAULT_MEMBERS = [
  { id: 1, name: 'dj',       phone: '1234567890', joined: '21 Aug 2026', due: '20 Sep 2026', fee: 10000, active: true, paid: true  },
  { id: 2, name: 'qwert',    phone: '123456757',  joined: '21 Aug 2026', due: '20 Sep 2026', fee: 100,   active: true, paid: false },
  { id: 3, name: 'xcvbn',    phone: '12345678',   joined: '21 Aug 2026', due: '20 Sep 2026', fee: 100,   active: true, paid: true  },
  { id: 4, name: 'qwertyui', phone: '1234567890', joined: '21 Aug 2026', due: '20 Sep 2026', fee: 100,   active: true, paid: false }
];

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    if (req.method === 'GET') {
      let members = await kv.get('members');
      if (!members) {
        members = DEFAULT_MEMBERS;
        await kv.set('members', members);
      }
      res.status(200).json({ members });
      return;
    }

    if (req.method === 'POST') {
      const members = (await kv.get('members')) || [];
      const body = req.body || {};
      const newMember = {
        id: Date.now(),
        name: body.name || 'Unnamed',
        phone: body.phone || '',
        joined: body.joined || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        due: body.due || '—',
        fee: Number(body.fee) || 0,
        active: true,
        paid: false
      };
      members.push(newMember);
      await kv.set('members', members);
      res.status(200).json({ members });
      return;
    }

    if (req.method === 'PUT') {
      const members = (await kv.get('members')) || [];
      const { id, ...updates } = req.body || {};
      const idx = members.findIndex((m) => m.id === id);
      if (idx === -1) {
        res.status(404).json({ error: 'Member not found' });
        return;
      }
      members[idx] = { ...members[idx], ...updates };
      await kv.set('members', members);
      res.status(200).json({ members });
      return;
    }

    if (req.method === 'DELETE') {
      const { id } = req.body || {};
      let members = (await kv.get('members')) || [];
      members = members.filter((m) => m.id !== id);
      await kv.set('members', members);
      res.status(200).json({ members });
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('members API error:', err);
    res.status(500).json({ error: 'Something went wrong reading/writing member data.' });
  }
};
