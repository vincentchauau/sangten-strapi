export default ({ env }) => ({
  host: env("HOST", "0.0.0.0"),
  port: env.int("PORT", 1337),
  app: {
    keys: env.array(
      "APP_KEYS",
      "0YYBezSPYh26H21MUqrAlw==,TZRBXyMr6ijFRsyF7RYbww==,otz4dWtQwvbQPxpvs7Gjbg==,x4oUupDfzuVYjBJn3IAo1Q=="
    ),
  },
});
