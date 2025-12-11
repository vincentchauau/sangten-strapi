"use strict";

module.exports = {
  routes: [
    {
      method: "GET",
      path: "/upload-url",
      handler: "upload-url.generate",
      config: {
        auth: false,
      },
    },
  ],
};
