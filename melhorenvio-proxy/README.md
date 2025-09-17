Melhor Envio - Vercel serverless proxy
======================================

This minimal project provides a serverless endpoint for Vercel that proxies requests to the Melhor Envio API,
keeping your API token secret.

Files:
 - /api/frete.js        -> serverless handler (POST)
 - package.json

How to deploy (recommended flow)
--------------------------------
1) Create a new GitHub repository and push this project (or upload the files).
   Example (locally):
     git init
     git add .
     git commit -m "melhorenvio-proxy"
     git branch -M main
     git remote add origin https://github.com/youruser/melhorenvio-proxy.git
     git push -u origin main

2) In Vercel dashboard: "New Project" -> Import Git Repository -> choose your repo -> Import.

3) In Vercel project settings add Environment Variables:
   - MELHOR_ENVIO_TOKEN = <your_melhor_envio_api_token>
   - ORIGIN_POSTAL_CODE = <your_origin_cep> (optional)

4) Deploy. After deploy your endpoint will be:
   https://<your-vercel-project>.vercel.app/api/frete

Request example (from frontend)
-------------------------------
fetch('https://<your-vercel-project>.vercel.app/api/frete', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    from: { postal_code: '01311000' },
    to: { postal_code: '04547000' },
    products: [{
      id: '1',
      width: 15,
      height: 30,
      length: 15,
      weight: 2000,
      insurance_value: 120.0,
      quantity: 1
    }]
  })
}).then(r => r.json()).then(console.log).catch(console.error);

Notes
-----
 - Adjust 'products' units to match Melhor Envio API (weight units may be grams or kilograms).
 - Use sandbox credentials first if available.
 - Limit CORS or implement additional checks if needed.
