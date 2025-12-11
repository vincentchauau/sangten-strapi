export default ({ env }) => ({
  auth: {
    secret: env("ADMIN_JWT_SECRET", "8wDWRbPpr5kzJ7+ZU+ADSA=="),
  },
  apiToken: {
    salt: env("API_TOKEN_SALT", "fOj80q9dWxj5ppouXKGhJA=="),
  },
  transfer: {
    token: {
      salt: env("TRANSFER_TOKEN_SALT", "+R+i4Z4bSkaNbarrZsRFQg=="),
    },
  },
  secrets: {
    encryptionKey: env("ENCRYPTION_KEY", "cRRnxpt51pGn9+f8YQ/p1A=="),
  },
  flags: {
    nps: env.bool("FLAG_NPS", true),
    promoteEE: env.bool("FLAG_PROMOTE_EE", true),
  },
});
