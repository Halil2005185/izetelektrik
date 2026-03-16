/* eslint-env node */
const path = require("path");

module.exports = ({ env }) => {
  const client = env("DATABASE_CLIENT", "postgres"); // اجعلها postgres

  return {
    connection: {
      client,
      connection: {
        connectionString: env("DATABASE_URL"), // رابط القاعدة من Railway
        ssl: {
          rejectUnauthorized: false, // ضروري لو Railway تستخدم SSL
        },
      },
      pool: { min: 2, max: 10 },
      acquireConnectionTimeout: 60000,
    },
  };
};
