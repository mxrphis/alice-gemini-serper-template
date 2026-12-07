import handler from "./api/index.js";

export default {
  async fetch(request) {
    let body = {};

    if (request.method === "POST") {
      try {
        body = await request.json();
      } catch {
        return Response.json(
          { error: "Invalid JSON" },
          { status: 400 }
        );
      }
    }

    let status = 200;
    const headers = new Headers();

    const req = {
      method: request.method,
      body
    };

    const res = {
      status(code) {
        status = code;
        return this;
      },
      setHeader(name, value) {
        headers.set(name, value);
        return this;
      },
      json(data) {
        return Response.json(data, {
          status,
          headers
        });
      }
    };

    return await handler(req, res);
  }
};
