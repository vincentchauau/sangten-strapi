export default {
  routes: [
    {
      method: "POST",
      path: "/register-upload",
      handler: "register-upload.create",
      config: {
        auth: false, // or true if you use JWT
      },
    },
  ],
};
