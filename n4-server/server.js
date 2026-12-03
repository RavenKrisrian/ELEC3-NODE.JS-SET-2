// Name: Raven Kristian Abarintos
// Section: IV-BSIT C
// Activity: N4
// Date: 2026-11-15

const http = require("http");
const PORT = 8000;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Home Page</h1><p>Name: Raven Kristian Abarintos</p><p>Section: IV-BSIT C</p>");
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>About Me</h1><p>I am a BSIT student learning Python and Node.js programming.</p>");
  } else if (req.url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Contact</h1><p>Contact page for the ELEC 3 activity.</p>");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Page not found");
  }
});

server.listen(PORT, () => console.log(`N4 server running at http://localhost:${PORT}`));
