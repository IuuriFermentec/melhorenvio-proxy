export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = req.body || {};
    // 'from' and 'to' are objects like: { postal_code: "01001000" }
    const from = body.from || { postal_code: process.env.ORIGIN_POSTAL_CODE || '01311000' };
    const to = body.to;
    let products = body.products;

    if (!to || !to.postal_code) {
      return res.status(400).json({ error: 'Missing destination (to.postal_code)' });
    }

    if (!products) {
      // default product (example) — weight in kg or g depends on Melhor Envio API; adjust if needed.
      products = [{
        id: "1",
        width: 15,
        height: 30,
        length: 15,
        weight: 2000,
        insurance_value: 100,
        quantity: 1
      }];
    }

    const token = process.env.MELHOR_ENVIO_TOKEN;
    if (!token) {
      return res.status(500).json({ error: 'Missing MELHOR_ENVIO_TOKEN environment variable' });
    }

    const payload = {
      from,
      to,
      products,
      options: { insurance_value: products[0].insurance_value || 0 }
    };

    const resp = await fetch('https://www.melhorenvio.com.br/api/v2/me/shipment/calculate', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        'User-Agent': 'melhorenvio-proxy (contact: you@domain.com)'
      },
      body: JSON.stringify(payload)
    });

    const data = await resp.json();
    return res.status(resp.ok ? 200 : resp.status).json(data);

  } catch (err) {
    console.error('Proxy error:', err);
    return res.status(500).json({ error: 'Proxy error', details: err.message });
  }
}
