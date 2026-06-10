export async function POST(request) {
  const { keyword, benefit1, benefit2 } = await request.json();
  
  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.DEEPSEEK_API_KEY}`
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [
        {
          role: "user",
          content: `Write a high-converting Shopify product description for ${keyword}.
          Highlight these 2 benefits: ${benefit1}, ${benefit2}.
          Keep it 60-80 words, conversational, focus on customer benefits not features.
          End with a soft call to action. Do not use jargon.`
        }
      ],
      temperature: 0.7,
      max_tokens: 200
    })
  });

  const data = await response.json();
  
  return new Response(JSON.stringify({
    description: data.choices[0].message.content.trim()
  }), {
    headers: { "Content-Type": "application/json" }
  });
}
