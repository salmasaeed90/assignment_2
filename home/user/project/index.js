const {EventEmitter} = require("node:events");
const os = require('node:os');
// const fsPromises = require("node:fs/promises");


const path = require("node:path");
const fs = require("node:fs");
const filePath = path.resolve("./test.txt");
const destfilePath = path.resolve("./dest.txt");
const notesfilePath = path.resolve("./notes.txt");
const asyncfilePath = path.resolve("./async.txt");
const bigfilePath = path.resolve("./big.txt");
const sourcefilePath = path.resolve("./source.txt");
const workfolder = path.resolve("./work/test.txt");
const folderPath = path.dirname(filePath);
const extFilePath = path.extname(filePath);
const fileName =path.basename(filePath);
const customEvent = new EventEmitter();



// 1. Write a function that logs the current file path and directory.(0.5 Grade)
// • Output Example: {File: “/home/user/project/index.js”, Dir: “/home/user/project”}

// console.log({
//   File: filePath,
//   Dir: folderPath
// });
// //or
// function currentFileName(file_path,folder_path){
//    return {
//         File: file_path,
//         Dir: folder_path,
//     }
// }
// console.log(currentFileName(filePath,folderPath));

///////////////////////////////////////////////////////////////////////////////////////////////
// 2. Write a function that takes a file path and returns its file name.(0.5 Grade)
// • Input Example: /user/files/report.pdf
// • Output Example:"report.pdf "

// console.log({
//   File: filePath,
//   Name:fileName
// });
// //or
// function getFileName(file_path){
//     return path.basename(file_path)
// }
// console.log(getFileName("/user/files/report.pdf"));

///////////////////////////////////////////////////////////////////////////////////////////////

// 3. Write a function that builds a path from an object (0.5 Grade)
// • Input Example:{ dir:"/folder", name"app":, ext:".js"}
// • Output Example: “/folder/app.js”

// function createPath(dir, name, ext){
//     return path.join(dir, name, ext);
// }
// console.log(createPath("/folder","app",".js"));

///////////////////////////////////////////////////////////////////////////////////////////////

// 4. Write a function that returns the file extension from a given file path.(0.5 Grade)
// • Input Example: /docs/readme.md"
// • Output Example: “.md”

// function getFileExt( file_path){
//     return path.extname( file_path);
// }
// console.log(getFileExt("/docs/readme.md"));

///////////////////////////////////////////////////////////////////////////////////////////////

// . Write a function that parses a given path and returns its name and ext.(0.5 Grade)
// • Input Example: /home/app/main.js
// • Output Example:{Name: “main”, Ext:“.js”}

// function currentFileName(file_path){
//     const parsedPath = path.parse(file_path);

//     return {
//         Name: parsedPath.name,
//         Ext: parsedPath.ext
//     };
// //    return {
// //         Name:  path.basename(file_path),
// //         Ext: path.extname(file_path),
// //     }
// }
// console.log(currentFileName("/home/app/main.js"));

///////////////////////////////////////////////////////////////////////////////////////////////

// Write a function that checks whether a given path is absolute.(0.5 Grade)
// • Input Example: /home/user/file.txt
// • Output Example: true


// function absolutePath(file_path){
//     return path.isAbsolute(file_path);
// }
// console.log(absolutePath("/home/user/file.txt"));

///////////////////////////////////////////////////////////////////////////////////////////////

// 7. Write a function that joins multiple segments (0.5 Grade)
// • Input:"src","components", "App.js"
// • Output Example: src/components/App.js

// function joinSegments(dir, folder, file ){
//     return path.join(dir, folder, file );
// }
// console.log(joinSegments("src","components", "App.js"));

///////////////////////////////////////////////////////////////////////////////////////////////

// 8. Write a function that resolves a relative path to an absolute one.(0.5 Grade)
// • Input Example: ./index.js
// • Output Example: /home/user/project/src/index.js

// function resolveRelativePath(file_path){
//     return path.resolve(file_path);
// }
// console.log(resolveRelativePath("./index.js"));

///////////////////////////////////////////////////////////////////////////////////////////////

// 9. Write a function that joins two paths.(0.5 Grade)
// • Input Example: /folder1, folder2/file.txt
// • Output Example: /folder1/folder2/file.txt

// function mergedPaths(dir, file_path){
//     return path.join(dir, file_path)
// }
// console.log(mergedPaths("/folder1", "folder2/file.txt"));

///////////////////////////////////////////////////////////////////////////////////////////////

// 10. Write a function that deletes a file asynchronously.(0.5 Grade)
// • Input Example: /path/to/file.txt
// • Output Example: The file.txt is deleted.

// fs.rm(destfilePath, ()=>{
//     console.log('The file.txt is deleted.');
    
// })

///////////////////////////////////////////////////////////////////////////////////////////////


// 11. Write a function that creates a folder synchronously.(0.5 Grade)
// • Output Example: “Success”


// try {
//      fs.mkdirSync(workfolder, { recursive: true} );
//      console.log('Success');
     
// } catch (error) {
//     console.log(error);
// }

///////////////////////////////////////////////////////////////////////////////////////////////

// 12. Create an event emitter that listens for a "start" event and logs a welcome message.(0.5 Grade)
// • Output Example: Welcome event triggered!

// customEvent.once('start', (err,data)=>{
//     console.log('Welcome event triggered!');
    
// })

// customEvent.emit('start');

///////////////////////////////////////////////////////////////////////////////////////////////

// 13. Emit a custom "login" event with a username parameter.(0.5 Grade)
// • Input Example: "Ahmed"
// • Output Example:“User logged in: Ahmed”


// customEvent.once('login', (username)=>{
//     console.log(`User logged in: ${username}`);
    
// })

// customEvent.emit('login', 'Ahmed');

///////////////////////////////////////////////////////////////////////////////////////////////

// 14. Read a file synchronously and log its contents.(0.5 Grade)
// • Input Example: "./notes.txt"
// • Output Example: the file content => “This is a note.”

// const result = fs.readFileSync(notesfilePath, 'utf-8');
// console.log(result);

///////////////////////////////////////////////////////////////////////////////////////////////

// 15. Write asynchronously to a file.(0.5 Grade)
// • Input: path: "./async.txt", content: "Async save"


// fs.writeFile(asyncfilePath, "Async save", (err)=>{
//    console.log(err); 
// });

///////////////////////////////////////////////////////////////////////////////////////////////

// 16. Check if a directory exists. (0.5 Grade)
// • Input Example: "./notes.txt"
// • Output Example: true

// const isExistFile = fs.existsSync(notesfilePath);
// console.log(isExistFile);


///////////////////////////////////////////////////////////////////////////////////////////////

// 17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
// • Output Example: {Platform: “win32”, Arch: “x64”}

// function osInfo(){
//     return {
//         Platform: os.platform(),
//         Arch: os.arch(),
//     }
// }
// console.log(osInfo());

///////////////////////////////////////////////////////////////////////////////////////////////

// 18. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade)
// • Input Example: "./big.txt"
// • Output Example: log each chunk

// const readStream = fs.createReadStream(asyncfilePath);
// readStream.on('readable',(chunk)=>{
//     console.log("read stream");
//     setInterval(()=>{
//         readStream.read()
//     },0)
    
    
// })

// readStream.on('data',(chunk)=>{
//     console.log(chunk); 
// })
///////////////////////////////////////////////////////////////////////////////////////////////
// 19. Use readable and writable streams to copy content from one file to another. (0.5 Grade)
// • Input Example: "./source.txt", "./dest.txt"
// • Output Example: File copied using streams

//read stream
// const readStream = fs.createReadStream(sourcefilePath);
// const writeStream = fs.createWriteStream(destfilePath);
// readStream.on('data',(chunk)=>{
//     console.log(chunk); 
    //write stream
//     writeStream.write(chunk);   
    
// })



///////////////////////////////////////////////////////////////////////////////////////////////
// 20. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)
// • Input Example: "./data.txt", "./data.txt.gz"

// const {createGzip} = require('node:zlib');
// const gzip = createGzip()

// const readStream = fs.createReadStream("./data.txt");
// const writeStream = fs.createWriteStream("./data.txt.gz");

// readStream.pipe(gzip).pipe(writeStream);



///////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////****HTTTTTTTP***///////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////////




