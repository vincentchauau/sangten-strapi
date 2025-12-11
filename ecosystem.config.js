module.exports = {
  apps: [
    {
      name: "strapi",
      script: "node",
      args: "node_modules/@strapi/strapi/bin/strapi.js start",
      env: {
        NODE_ENV: "production",
        NODE_OPTIONS: "--max_old_space_size=2048"
      }
    }
  ]
};