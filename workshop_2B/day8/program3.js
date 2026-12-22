const program3=require('https')
const createserver = program3.createServer((req,res)=>{
    res.writeHead(200,{'content-type':'text/html'})
    res.end('<h1> HELLO, THIS IS MY FIRST SERVER.....MEH YAHA KA PAPA HU</h1>')
})
createserver.listen(4001,()=>{
    console.log('server is running on port 4001')
})