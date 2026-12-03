// Name: Raven Kristian Abarintos
// Section: IV-BSIT C
// Activity: N5
// Date: 2026-11-15

const http = require("http");
let students = [
  { id: 1, name: "Raven Kristian Abarintos", course: "BSIT" },
  { id: 2, name: "Alex Santos", course: "BSIT" },
  { id: 3, name: "Jamie Cruz", course: "BSIT" }
];

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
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

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts[0] !== "api" || parts[1] !== "students" || parts.length > 3) {
    return sendJson(res, 404, { message: "Endpoint not found." });
  }

  if (req.method === "GET" && parts.length === 2) {
    return sendJson(res, 200, students);
  }

  const id = parts.length === 3 ? Number(parts[2]) : null;
  if (parts.length === 3 && (!Number.isInteger(id) || id <= 0)) {
    return sendJson(res, 400, { message: "ID must be a positive integer." });
  }

  if (req.method === "GET" && parts.length === 3) {
    const student = students.find(item => item.id === id);
    return student ? sendJson(res, 200, student) : sendJson(res, 404, { message: "Student not found." });
  }

  if (req.method === "POST" && parts.length === 2) {
    try {
      const data = await readJson(req);
      if (typeof data.name !== "string" || !data.name.trim() ||
          typeof data.course !== "string" || !data.course.trim()) {
        return sendJson(res, 400, { message: "name and course are required strings." });
      }
      const newStudent = {
        id: students.length ? Math.max(...students.map(item => item.id)) + 1 : 1,
        name: data.name.trim(),
        course: data.course.trim()
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    } catch (error) {
      return sendJson(res, 400, { message: error.message });
    }
  }

  if (req.method === "PUT" && parts.length === 3) {
    const student = students.find(item => item.id === id);
    if (!student) return sendJson(res, 404, { message: "Student not found." });
    try {
      const data = await readJson(req);
      if (typeof data.name !== "string" || !data.name.trim() ||
          typeof data.course !== "string" || !data.course.trim()) {
        return sendJson(res, 400, { message: "name and course are required strings." });
      }
      student.name = data.name.trim();
      student.course = data.course.trim();
      return sendJson(res, 200, student);
    } catch (error) {
      return sendJson(res, 400, { message: error.message });
    }
  }

  if (req.method === "DELETE" && parts.length === 3) {
    const index = students.findIndex(item => item.id === id);
    if (index === -1) return sendJson(res, 404, { message: "Student not found." });
    const deleted = students.splice(index, 1)[0];
    return sendJson(res, 200, { message: "Student deleted.", student: deleted });
  }

  return sendJson(res, 405, { message: "Method not allowed for this endpoint." });
});

server.listen(8000, () => console.log("N5 Students API running at http://localhost:8000"));
