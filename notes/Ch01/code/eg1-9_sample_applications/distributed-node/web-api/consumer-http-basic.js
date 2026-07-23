#!/usr/bin/env node

// npm install fastify@3.2 node-fetch@2.6
// actual: fastify@5.10.0, node-fetch ignored
const server = require("fastify")();
const { loadEnvFile } = require("process");

loadEnvFile(".env");

const HOST = process.env.HOST || "127.0.0.1";
const PORT = process.env.PORT || 3000;
const TARGET = process.env.TARGET || "localhost:4000";

server.get("/", async () => {
  const req = await fetch(`http://${TARGET}/recipes/42`);
  const producer_data = await req.json();
  return {
    consumer_pid: process.pid,
    producer_data,
  };
});

server.listen({ port: PORT, host: HOST }, () => {
  console.log(`Consumer running at http://${HOST}:${PORT}/`);
});
