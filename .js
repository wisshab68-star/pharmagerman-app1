document.getElementById('submitBtn').addEventListener('click', async () => {
  const userInput = document.getElementById('userInput').value;
  const responseDiv = document.getElementById('response');

  responseDiv.textContent = "Chargement...";

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}` // depuis config.js
      },
      body: JSON.stringify({
        model: "gpt-4",
        messages: [
          { role: "system", content: "Tu es un expert en allemand pharmaceutique. Réponds clairement et professionnellement." },
          { role: "user", content: userInput }
        ],
        max_tokens: 200
      })
    });

    const data = await res.json();
    responseDiv.textContent = data.choices[0].message.content;
  } catch (error) {
    responseDiv.textContent = "Erreur : " + error.message;
  }
});