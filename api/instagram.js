const ALLOWED_USERNAMES = new Set([
  'jumpa275', 'yungsaintpaul', 'kani82', 'dilla.mp3', 'sonos_cliq',
  'nyaapolo', 'haramburg', 'nimo', 'bausashaus', 'kmn_azet', 'apache',
  'mero_428', 'miksu', 'macloud', 'badchieff', 'diggiduwaist',
  'prodby_lucry', 'reezysupreem'
]);

module.exports = async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).json({ error: 'Method not allowed' });
  }

  const username = String(request.query.username || '').trim().toLowerCase().replace(/^@/, '');
  if (!ALLOWED_USERNAMES.has(username)) {
    return response.status(400).json({ error: 'Unknown Instagram account' });
  }

  const accessToken = process.env.META_ACCESS_TOKEN;
  const instagramUserId = process.env.META_IG_USER_ID;
  const graphVersion = process.env.META_GRAPH_VERSION || 'v25.0';
  if (!accessToken || !instagramUserId) {
    return response.status(503).json({ error: 'Instagram API is not configured' });
  }

  const fields = `business_discovery.username(${username}){username,media.limit(3){id,caption,media_type,media_url,thumbnail_url,permalink,timestamp}}`;
  const url = new URL(`https://graph.facebook.com/${graphVersion}/${instagramUserId}`);
  url.searchParams.set('fields', fields);
  url.searchParams.set('access_token', accessToken);

  try {
    const graphResponse = await fetch(url, { headers: { Accept: 'application/json' } });
    const graphData = await graphResponse.json();
    if (!graphResponse.ok) {
      console.error('Instagram Graph API error', graphData?.error?.code, graphData?.error?.type);
      return response.status(502).json({ error: 'Instagram feed is temporarily unavailable' });
    }

    const media = (graphData.business_discovery?.media?.data || []).map(item => ({
      id: item.id,
      caption: item.caption || '',
      mediaType: item.media_type,
      imageUrl: item.thumbnail_url || item.media_url,
      permalink: item.permalink,
      timestamp: item.timestamp
    })).filter(item => item.imageUrl && item.permalink);

    response.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=1800');
    return response.status(200).json({ username, media });
  } catch (error) {
    console.error('Instagram feed request failed', error?.message);
    return response.status(502).json({ error: 'Instagram feed is temporarily unavailable' });
  }
};
