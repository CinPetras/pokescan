export default async function handler(req, res) {
  try {
    const { image } = req.body;
    if (!image) {
      return res.status(400).json({ error: 'No image provided' });
    }

    // Fake recognition logic (replace with OpenAI Vision / TCG API)
    const fakePokemon = {
      name: "Pikachu",
      price: "$12.50",
      image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
    };

    res.status(200).json(fakePokemon);
  } catch (err) {
    res.status(500).json({ error: "Failed to scan card" });
  }
}