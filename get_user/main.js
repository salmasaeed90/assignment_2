const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path")

// Part2: Simple CRUD Operations Using HTTP (5 Grades)
// • For all the following APIs, you must use the fs module to read and write data from a JSON file (e.g., users.json).
// • Do not store or manage data using arrays


// 5)Create an API that gets User by ID. (1 Grade)
// o URL: GET /user/:id
// o Output:

const server = http.createServer((req, res) => {

    const { url, method } = req;

    if (url.includes("/user/") && method === "GET") {

        const id = url.split("/")[2];

        const usersPath = path.resolve("./user.json");

        fs.readFile(usersPath, { encoding: "utf-8" }, (error, data) => {

            if (error) {
                res.writeHead(500, {"content-type": "application/json"});

                res.end(JSON.stringify({
                    msg: "Something Went Wrong"
                }));

                return;
            }

            try {

                const users = JSON.parse(data);

                const user = users.find((user) => {
                    return String(user.id) === id;
                });

                if (!user) {
                    res.writeHead(404, {"content-type": "application/json"});
                    res.end("user not found");
                    return;
                }

                res.writeHead(200, {"content-type": "application/json"});

                res.end(JSON.stringify({
                    msg: "Success",
                    user: user
                }));

            } catch (error) {

                res.writeHead(500, {"content-type": "application/json"});

                res.end(JSON.stringify({
                    msg: "Something Went Wrong"
                }));

            }

        });

    }

});


let port = 3000;
server.listen(port, ()=>{
    console.log(`server is running on ${port} `);
    
});
server.on("error", (err)=>{
    if(err){
        ++port;
        console.log(`server is running on ${port} `);
    }
})