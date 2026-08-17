const http = require("http");

const server = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    let page = "";

    if (req.url === "/") {

        page = `
            <h1>Home</h1>
            <p>Welcome to my personal portfolio.</p>
        `;

    } else if (req.url === "/about") {

        page = `
            <h1>About Me</h1>
            <p>Hello! I am a student learning Node.js and Full Stack Development.</p>
        `;

    } else if (req.url === "/skills") {

        page = `
            <h1>Skills</h1>
            <ul>
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>Node.js</li>
            </ul>
        `;

    } else if (req.url === "/projects") {

        page = `
            <h1>Projects</h1>
            <ul>
                <li>Student Management System</li>
                <li>Portfolio Website</li>
                <li>Node.js Server</li>
            </ul>
        `;

    } else if (req.url === "/contact") {

        page = `
            <h1>Contact Details</h1>
            <p>Email: ssoham.2006@gmail.com</p>
            <p>Phone: 9876543210</p>
        `;

    } else {

        res.writeHead(404, {
            "Content-Type": "text/html"
        });

        res.end(`
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
        `);

        return;
    }

    res.end(`
        <!DOCTYPE html>
        <html>
            <head>
                <title>My Portfolio</title>
            </head>

            <body>

                <nav>
                    <a href="/">Home</a> |
                    <a href="/about">About Me</a> |
                    <a href="/skills">Skills</a> |
                    <a href="/projects">Projects</a> |
                    <a href="/contact">Contact</a>
                </nav>

                <hr>

                ${page}

            </body>
        </html>
    `);
});

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});