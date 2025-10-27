import fetch from 'node-fetch';

export default async function handler(req, res) {
  const q = req.query.q || '';
  const cc = req.query.cc === '1';
  const key = process.env.YT_API_KEY;
  if(!key) return res.status(500).json({ error: 'YT_API_KEY not configured' });
  const params = new URLSearchParams({
    part: 'snippet',
    maxResults: '18',
    q,
    type: 'video',
    key
  });
  if(cc) params.append('videoLicense','creativeCommon');
  const url = `https://www.googleapis.com/youtube/v3/search?${params.toString()}`;
  try{
    const r = await fetch(url);
    const data = await r.json();
    res.status(200).json(data);
  }catch(err){
    res.status(500).json({ error: err.message });
  }
}
