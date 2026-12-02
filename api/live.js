export default async function handler(req, res) {
  const key = process.env.CRICKETDATA_API_KEY;

  if (!key) {
    return res.status(500).json({ error: "API key missing" });
  }

  try {
    const response = await fetch(
      `https://api.cricapi.com/v1/currentMatches?apikey=${encodeURIComponent(key)}&offset=0`
    );

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: "Unable to fetch scores" });
  }
}
