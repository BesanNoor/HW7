//נור צובח- 214459463
//לרה חורי-211565445
//50-2
const http = require("http");
const { readFileSync } = require("fs");

const homePage = readFileSync("./templates/page.html");
const aboutPage = readFileSync("./templates/about.html");
const contactUsPage = readFileSync("./templates/contactUs.html");
const homeStyles = readFileSync("./templates/css/page.css");
const bookImage = readFileSync("./templates/image/JSCover.jpg");

const server = http.createServer((req, res) => {
  const url = req.url;
  console.log(url);

  // home page
  if (url === "/" || url === "/home") {
    res.writeHead(200, { "content-type": "text/html" });
    res.end(homePage);
  }
  // about page
  else if (url === "/about") {
    res.writeHead(200, { "content-type": "text/html" });
    res.end(aboutPage);
  }
  // contact Us page
  else if (url === "/contactUs") {
    res.writeHead(200, { "content-type": "text/html" });
    res.end(contactUsPage);
  }
  // styles
  else if (url === "/page.css") {
    res.writeHead(200, { "content-type": "text/css" });
    res.end(homeStyles);
  }
  // image
  else if (url === "/JSCover.jpg") {
    res.writeHead(200, { "content-type": "image/jpeg" });
    res.end(bookImage);
  }
  // 404
  else {
    res.writeHead(404, { "content-type": "text/html" });
    res.end("<h1>Page not found</h1>");
  }
});

server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
