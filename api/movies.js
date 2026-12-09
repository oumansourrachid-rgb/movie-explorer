export default async function handler(req, res) {
  const apiKey = process.env.TMDB_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "TMDB_API_KEY is not configured" });
  }

  const type = req.query.type === "tv" ? "tv" : "movie";
  const query = (req.query.q || "").trim();

  const endpoint = query
    ? `https://api.themoviedb.org/3/search/${type}?api_key=${apiKey}&query=${encodeURIComponent(query)}`
    : `https://api.themoviedb.org/3/trending/${type}/week?api_key=${apiKey}`;

  try {
    const response = await fetch(endpoint);

    if (!response.ok) {
      return res.status(response.status).json({ error: "TMDB request failed" });
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch data from TMDB" });
  }
}