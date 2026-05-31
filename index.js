const fs = require("fs");
const path = require("path");
const fsPromise = require("fs/promises");

async function main() {
  // 1. WRITE FILE

  // async callback way
  fs.writeFile("hello.txt", "Hello World!", (err) => {
    if (err) throw err;
    console.log("1. File Written!");
  });

  //promise way (modern)
  await fsPromise.writeFile("hello2.txt", "Hello Promises!");
  console.log("2. File written with promises!");

  // 2. READ FILE
  // async callback way
  fs.readFile("hello.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("3. File Content:", data);
  });

  // promise way (modern)
  const data = await fsPromise.readFile("hello2.txt", "utf8");
  console.log("4. File contents:", data);

// 3. Append to file 
await fsPromise.appendFile('hello.txt', '\n New line added!');
console.log('5. Content appended!');

// 4. CHECK IF FILE EXIST
try{
await fsPromise.access('hello.txt');
console.log('6. File exists!');
}catch{
console.log('6. File does not exist!');
}

// 5. DELETE FILE
await fsPromise.unlink('hello2.txt');
console.log('7. File deleted!');

// CREATE DIRECTORY 
await fsPromise.mkdir('myFolder',{recursive: true});
// recursive: true -> no error if folder already exists
console.log('8. Folder created!');

//  7. READ DIRECTORY
const files = await fsPromise.readdir('./');
console.log('9. Files in directory:', files); //9. Files in directory: [
                                                //   'hello.txt',
                                                //   'index.js',
                                                //   'myFolder',
                                                //   'node_modules',
                                                //   'package-lock.json',
                                                //   'package.json',
                                                //   'renamed.txt'
                                                // ]

// 8. RENAME FILE
await fsPromise.rename('hello.txt', 'renamed.txt');
console.log('10. File renamed!'); 

// 9. GET FILE INFO
const stats= await fsPromise.stat('renamed.txt');
console.log('11. File size:', stats.size, 'bytes'); //11. File size: 29 bytes
console.log('       Is file:', stats.isFile()); //Is file: true
console.log('       Is directory:', stats.isDirectory()); // Is directory: false
console.log('       created', stats.birthtime); // created 2026-05-19T18:15:37.491Z

// PATH MODULES
console.log('12. path.join:', path.join(__dirname,'myFolder','file.txt'));
//path.join: /Users/jitendra/Jitendra/Node Practice/fileio-practice/myFolder/file.txt

console.log('13. path.basename:', path.basename('/user/jitendra/file.txt')); //file.txt
console.log('14. path.extname:', path.extname('file.txt')); //.txt
console.log('15. path.dirname:', path.dirname('./user/jitendra/file.txt')); // path.dirname: ./user/jitendra
console.log('16. __dirname:', __dirname); //__dirname: /Users/jitendra/Jitendra/Node Practice/fileio-practice
console.log('17. __filename:', __filename); // __filename: /Users/jitendra/Jitendra/Node Practice/fileio-practice/index.js

}

main().catch(console.error);
