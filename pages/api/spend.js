// API route to fetch Facebook Ads spending data
// This runs on the server, keeping your access token secure

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const accountId = process.env.FB_ACCOUNT_ID;
  const accessToken = process.env.FB_ACCESS_TOKEN;

  if (!accountId || !accessToken) {
    return res.status(500).json({ 
      error: 'Missing configuration. Please set FB_ACCOUNT_ID and FB_ACCESS_TOKEN in environment variables.' 
    });
  }

  try {
    const url = `https://adsmanager-graph.facebook.com/v22.0/${accountId}`;
    const params = new URLSearchParams({
      access_token: accessToken,
      fields: 'amount_spent,spend_cap,balance,currency',
      method: 'get'
    });

    const response = await fetch(`${url}?${params}`);
    
    if (!response.ok) {
      const errorData = await response.json();
      return res.status(response.status).json({ 
        error: errorData.error?.message || 'Failed to fetch data from Facebook API' 
      });
    }

    const data = await response.json();
    
    // Return the data to the frontend
    res.status(200).json(data);
    
  } catch (error) {
    console.error('Error fetching Facebook Ads data:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      details: error.message 
    });
  }
}
