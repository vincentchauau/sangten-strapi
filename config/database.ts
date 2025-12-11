import path from "path";

export default ({ env }) => {
  const client = env("DATABASE_CLIENT", "postgres");

  // log out all variables for debugging
  console.log("Database Configuration:");
  console.log("Client:", client);
  console.log(
    "Host:",
    env(
      "DATABASE_HOST",
      "sangten-db.c96gosku2wzg.ap-southeast-1.rds.amazonaws.com"
    )
  );
  console.log("Port:", env.int("DATABASE_PORT", 5432));
  console.log("Database Name:", env("DATABASE_NAME", "postgres"));
  console.log("Username:", env("DATABASE_USERNAME", "postgres"));
  console.log("Password:", env("DATABASE_PASSWORD", "ciR8uz93uLI4w9EVQbPH"));
  console.log(
    "Connection Timeout:",
    env.int("DATABASE_CONNECTION_TIMEOUT", 60000)
  );
  console.log("SSL:", {
    rejectUnauthorized: false,
  });
  console.log("Schema:", "public");
  console.log("Pool Min:", 2);
  console.log("Pool Max:", 10);

  const connections = {
    postgres: {
      connection: {
        host: env(
          "DATABASE_HOST",
          "sangten-db.c96gosku2wzg.ap-southeast-1.rds.amazonaws.com"
        ),
        port: env.int("DATABASE_PORT", 5432),
        database: env("DATABASE_NAME", "postgres"),
        user: env("DATABASE_USERNAME", "postgres"),
        password: env("DATABASE_PASSWORD", "ciR8uz93uLI4w9EVQbPH"),
        ssl: {
          rejectUnauthorized: false,
        },
        schema: "public",
      },
      pool: {
        min: 2,
        max: 10,
      },
    },
  };

  return {
    connection: {
      client,
      ...connections[client],
      acquireConnectionTimeout: env.int("DATABASE_CONNECTION_TIMEOUT", 60000),
    },
  };
};
