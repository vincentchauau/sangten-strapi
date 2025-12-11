export default [
  "strapi::logger",
  "strapi::errors",
  "strapi::security",
  {
    name: "strapi::security",
    config: {
      contentSecurityPolicy: {
        directives: {
          "img-src": [
            "'self'",
            "data:",
            "blob:",
            "https://market-assets.strapi.io",
            "https://sangtay.s3.ap-southeast-1.amazonaws.com", // ✅ add your bucket URL
          ],
        },
      },
    },
  },
  {
    name: "strapi::cors",
    config: {
      origin: ["https://sangtay.vn", "http://localhost:3000"], // your Amplify domain
      methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
      headers: ["Content-Type", "Authorization"],
      credentials: true,
    },
  },
  {
    name: "strapi::session",
    config: {
      cookie: {
        secure: true, // must be true in production (HTTPS)
        httpOnly: true,
        sameSite: "None", // critical for cross-origin
      },
    },
  },
  "strapi::poweredBy",
  "strapi::query",
  "strapi::body",
  "strapi::favicon",
  "strapi::public",
];
