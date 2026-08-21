// Vercel serverless function — /api/settings
// Stores simple app settings (org name, currency symbol) in Vercel KV
// so the Settings panel actually persists changes.

const { kv } = require('@vercel/kv');

const DEFAULT_SETTINGS = {
  orgName: 'Fitness Empire Gym',
  currency: '₹'
};

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    if (req.method === 'GET') {
      let settings = await kv.get('settings');
      if (!settings) {
        settings = DEFAULT_SETTINGS;
        await kv.set('settings', settings);
      }
      res.status(200).json({ settings });
      return;
    }

    if (req.method === 'PUT') {
      const current = (await kv.get('settings')) || DEFAULT_SETTINGS;
      const updated = { ...current, ...(req.body || {}) };
      await kv.set('settings', updated);
      res.status(200).json({ settings: updated });
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('settings API error:', err);
    res.status(500).json({ error: 'Something went wrong saving settings.' });
  }
};
