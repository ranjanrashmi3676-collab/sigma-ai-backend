export default {
  async fetch(request) {
    return new Response(
      JSON.stringify({
        status: "SIGMA AI Backend Working!",
        message: "Cloudflare Worker deployed successfully."
      }),
      {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*"
        }
      }
    );
  }
};
