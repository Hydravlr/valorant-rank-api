export default async function handler(req, res) {
  const response = await fetch("https://api.henrikdev.xyz/valorant/v1/mmr/eu/Sam hdx 900/1TAP");
  const data = await response.json();

  const rank = data.data.currenttierpatched;
  const rr = data.data.ranking_in_tier;

  res.status(200).send(`${rank} - ${rr} RR `);
}
