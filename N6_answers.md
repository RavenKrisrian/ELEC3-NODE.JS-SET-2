# N6 Answers: Middleware and API Testing

Name: Raven Kristian Abarintos  
Section: IV-BSIT C

Middleware is a function that runs during the request-response cycle of a server. It receives information about the incoming request and response, and it may perform a task before the route handler sends the result. In this activity, the logger middleware runs for every incoming request. It records the HTTP method, requested URL, and current date and time in the terminal. After logging, it calls `next()` so the request moves to the next middleware. The JSON header middleware sets the Content-Type header to application/json and then calls `next()` as well. After both middleware functions finish, the route handler processes the API endpoint and returns the response. This order helps keep logging and response-header setup separate from the API route code.
