import { after, before, beforeEach, mock, test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import express from "express";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";

// A small fake Strapi, so the tests don't need a real one.
let writes;
let failWrites;
const strapi = http.createServer((req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  };
  req.resume();
  if (req.url === "/admin/login") return send(200, { data: { token: "strapi-admin" } });
  if (req.method === "GET") return send(200, { data: { imagePublicId: "old" } });
  if (failWrites) return send(500, {});
  writes.push(req.method);
  return send(200, { data: {} });
});

const listen = (server) =>
  new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(`http://127.0.0.1:${server.address().port}`));
  });

let app;
let base;
const destroy = mock.method(cloudinary.uploader, "destroy", async () => ({}));

before(async () => {
  process.env.JWT_SECRET = "test-secret";
  process.env.STRAPI_API_TOKEN = "strapi-token";
  process.env.STRAPI_URL = await listen(strapi);
  const { default: router } = await import("../routes/adminProxy.js");
  app = http.createServer(express().use(express.json()).use("/api/admin", router));
  base = await listen(app);
});

after(() => {
  for (const server of [app, strapi]) {
    server.closeAllConnections();
    server.close();
  }
});

beforeEach(() => {
  writes = [];
  failWrites = false;
  destroy.mock.resetCalls();
});

const sign = (secret, options) => jwt.sign({ email: "admin@test.com" }, secret, options);
const admin = () => sign("test-secret");
const product = { name: "Avize", productCode: "A1", imageUrl: "a.jpg", imagePublicId: "old" };
const call = (method, path, token, data) =>
  fetch(`${base}/api/admin${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: data && JSON.stringify({ data }),
  });
const destroyed = () => destroy.mock.calls.map((c) => c.arguments[0]);

for (const [method, path] of [["POST", "/upload"], ["POST", "/products"], ["PUT", "/products/p1"], ["DELETE", "/products/p1"]]) {
  test(`${method} ${path} needs a valid admin token`, async () => {
    assert.equal((await call(method, path, null, product)).status, 401);
    assert.equal((await call(method, path, sign("wrong-secret"), product)).status, 403);
    assert.equal((await call(method, path, sign("test-secret", { expiresIn: -1 }), product)).status, 403);
    assert.deepEqual(writes, []);
    assert.deepEqual(destroyed(), []);
  });
}

test("an admin can add and delete a product", async () => {
  assert.equal((await call("POST", "/products", admin(), product)).status, 200);
  assert.equal((await call("DELETE", "/products/p1", admin())).status, 200);
  assert.deepEqual(writes, ["POST", "DELETE"]);
});

test("a product needs a name, a code and an image", async () => {
  for (const field of ["name", "productCode", "imageUrl"]) {
    assert.equal((await call("POST", "/products", admin(), { ...product, [field]: "" })).status, 400);
  }
  assert.deepEqual(writes, []);
});

test("the admin session lasts 7 days", async () => {
  const { token } = await (await call("POST", "/login")).json();
  const { iat, exp } = jwt.verify(token, "test-secret");
  assert.equal(exp - iat, 7 * 24 * 60 * 60);
});

test("a failed edit keeps the product's current image", async () => {
  failWrites = true;
  assert.equal((await call("PUT", "/products/p1", admin(), product)).status, 500);
  assert.deepEqual(destroyed(), []);
});

test("a failed edit removes only the new image", async () => {
  failWrites = true;
  await call("PUT", "/products/p1", admin(), { ...product, imagePublicId: "new" });
  assert.deepEqual(destroyed(), ["new"]);
});

test("a successful edit removes the replaced image", async () => {
  assert.equal((await call("PUT", "/products/p1", admin(), { ...product, imagePublicId: "new" })).status, 200);
  assert.deepEqual(destroyed(), ["old"]);
});
