module.exports = {
  HOST: "ep-plain-water-ae642lls-pooler.c-2.us-east-2.aws.neon.tech",
  USER: "neondb_owner",
  PASSWORD: "npg_JSRI6LsO0Xrp",
  DB: "biblioteca",
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};
