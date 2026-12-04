export default {
  async fetch(request, env, ctx) {
    return new Response("hello from muse-node pipeline test", { status: 200, headers: { "content-type": "text/plain" } });
  }
};
