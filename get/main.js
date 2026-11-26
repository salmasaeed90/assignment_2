const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path")

// Part2: Simple CRUD Operations Using HTTP (5 Grades)
// • For all the following APIs, you must use the fs module to read and write data from a JSON file (e.g., users.json).
// • Do not store or manage data using arrays


// 1)Create an API that adds a new user to your users stored in a JSON file (1 Grade)
//  (ensure that the email of the new user doesn’t exist before)
// o URL: POST /user
const server = http.createServer((req,res)=>{

    const {url,method} = req;

    if(url === "/signup" && method == "POST"){

        //to recive data I want to read data form stream => event and listen on it
        let body = "";

        req.on('data', (chunk)=>{
            body +=chunk;    
        })

        req.on('end', async ()=>{
            try {
                 body = JSON.parse(body);
                const {email }= body;
                const usersPath = path.resolve("./user.json");
                let users = await fs.readFile(usersPath, {encoding:'utf-8'});
                
                users = JSON.parse(users);
                const result = users.findIndex((user)=>{
                    return user.email === email;
                })

                if(result != -1){
                    res.writeHead(409, {"content-type": "application/json"})
                    res.end(JSON.stringify({"msg":"Emal Already Exsits"}))
                    return;
                };
                body.id =  Date.now();
                users.push(body);
                await fs.writeFile(usersPath, JSON.stringify(users));
                res.writeHead(200, {"content-type": "application/json"})
                res.end(JSON.stringify({"msg":"Done"}))
                
                
            } catch (error) {
                console.log(error);
                //500=> system error
                res.writeHead(500, {"content-type": "text/plain"})
                res.end('Something Went wrong')   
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