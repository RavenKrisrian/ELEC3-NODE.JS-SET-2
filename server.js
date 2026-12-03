// Name: Raven Kristian Abarintos
// Section: IV-BSIT C
// Activity: N6
// Date: 2026-11-15

const http = require("http");
let students = [
  { id: 1, name: "Raven Kristian Abarintos", course: "BSIT" },
  { id: 2, name: "Alex Santos", course: "BSIT" },
  { id: 3, name: "Jamie Cruz", course: "BSIT" }
];

// A small middleware runner. Each middleware receives req, res, and next().
function runMiddleware(stack, req, res, finalHandler) {
  let index = 0;
  function next() {
    const middleware = stack[index++];
    if (middleware) middleware(req, res, next);
    else finalHandler();
  }
  next();
}

// Middleware 1: log method, URL, and date/time for every request.
function loggerMiddleware(req, res, next) {
  console.log(`${req.method} ${req.url} | ${new Date().toLocaleString()}`);
  next();
}

// Middleware 2: set JSON content type for API responses.
function jsonHeaderMiddleware(req, res, next) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  next();
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode);
  res.end(JSON.stringify(data));
}
function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1_000_000) reject(new Error("Request body is too large."));
    });
    req.on("end", () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch { reject(new Error("Request body must contain valid JSON.")); }
    });
    req.on("error", reject);
  });
}

async function routeHandler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts[0] !== "api" || parts[1] !== "students" || parts.length > 3) {
    return sendJson(res, 404, { message: "Endpoint not found." });
  }
  if (req.method === "GET" && parts.length === 2) return sendJson(res, 200, students);

  const id = parts.length === 3 ? Number(parts[2]) : null;
  if (parts.length === 3 && (!Number.isInteger(id) || id <= 0)) {
    return sendJson(res, 400, { message: "ID must be a positive integer." });
  }

  if (req.method === "GET" && parts.length === 3) {
    const found = students.find(student => student.id === id);
    return found ? sendJson(res, 200, found) : sendJson(res, 404, { message: "Student not found." });
  }
  if (req.method === "POST" && parts.length === 2) {
    try {
      const data = await readJson(req);
      if (typeof data.name !== "string" || !data.name.trim() ||
          typeof data.course !== "string" || !data.course.trim()) {
        return sendJson(res, 400, { message: "name and course are required strings." });
      }
      const item = {
        id: students.length ? Math.max(...students.map(student => student.id)) + 1 : 1,
        name: data.name.trim(), course: data.course.trim()
      };
      students.push(item);
      return sendJson(res, 201, item);
    } catch (error) {
      return sendJson(res, 400, { message: error.message });
    }
  }
  if (req.method === "PUT" && parts.length === 3) {
    const found = students.find(student => student.id === id);
    if (!found) return sendJson(res, 404, { message: "Student not found." });
    try {
      const data = await readJson(req);
      if (typeof data.name !== "string" || !data.name.trim() ||
          typeof data.course !== "string" || !data.course.trim()) {
        return sendJson(res, 400, { message: "name and course are required strings." });
      }
      found.name = data.name.trim();
      found.course = data.course.trim();
      return sendJson(res, 200, found);
    } catch (error) {
      return sendJson(res, 400, { message: error.message });
    }
  }
  if (req.method === "DELETE" && parts.length === 3) {
    const index = students.findIndex(student => student.id === id);
    if (index < 0) return sendJson(res, 404, { message: "Student not found." });
    const removed = students.splice(index, 1)[0];
    return sendJson(res, 200, { message: "Student deleted.", student: removed });
  }
  return sendJson(res, 405, { message: "Method not allowed for this endpoint." });
}

const server = http.createServer((req, res) => {
  runMiddleware([loggerMiddleware, jsonHeaderMiddleware], req, res, () => {
    routeHandler(req, res).catch(error => {
      if (!res.headersSent) sendJson(res, 500, { message: "Internal server error." });
      else res.end();
      console.error(error);
    });
  });
});

server.listen(8000, () => console.log("N6 Middleware API running at http://localhost:8000"));
