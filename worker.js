export default {
  async fetch(request, env) {

    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers });
    }

    if (request.method === "GET") {
      return new Response(
        JSON.stringify({
          status: "SIGMA AI Backend Working!"
        }),
        { headers }
      );
    }

    try {
      const { message } = await request.json();

      const gemini = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: message
                  }
                ]
              }
            ]
          })
        }
      );

      const data = await gemini.json();

      return new Response(
        JSON.stringify({
          reply:
            data.candidates?.[0]?.content?.parts?.[0]?.text ||
            "No response."
        }),
        { headers }
      );

    } catch (e) {
      return new Response(
        JSON.stringify({
          error: e.message
        }),
        {
          status: 500,
          headers
        }
      );
    }
  }
};
