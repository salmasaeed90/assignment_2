const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path")

// Part2: Simple CRUD Operations Using HTTP (5 Grades)
// • For all the following APIs, you must use the fs module to read and write data from a JSON file (e.g., users.json).
// • Do not store or manage data using arrays


// 3)Create an API that deletes a User by ID. The user id should be retrieved from the URL (1 Grade)
//  Note: Remember to delete the user from the file
// o URL: DELETE /user/id

const server = http.createServer((req, res) => {
    const {url, method} = req;

    if(url.includes("/user/") && method === "DELETE"){

        let userId = url.split("/")[2];
        const usersPath = path.resolve("./user.json");
        fs.readFile('data',{encoding:'utf-8'},  async (error, data)=>{

            try {

                const users = JSON.parse(data);
                const userIndex = users.findIndex((user)=>{
                    return String(user.id === id);
                })
                if(userIndex === -1){
                    res.writeHead(404, {
                        "content-type": "application/json"
                    });     
                    res.end("User Not Found");
                    return;                                                                                                                                                                                                                                                                                                         
                }

                //delete user
                 await fs.writeFile(
                    usersPath,
                    JSON.stringify(users)
                );
                 res.writeHead(200, {"content-type": "application/json"});

                res.end("User Deleted Successfully");
                
            } catch (error) {
                res.writeHead(500, {"content-type": "text/plain"})
                res.end('Something Went wrong'); 
            }
        })
    }

     //error handlling
    req.on('error', ()=>{
        console.log("request error");
        
    })
     res.on('error', ()=>{
        console.log("response error");
        
    })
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
