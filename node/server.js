import http from 'http';

const students=[
    {id:1,name:"dayanand",age:19,course:"ISE"},
    {id:2,name:"premanand",age:19,course:"ISE"},
    {id:3,name:"ajayanand",age:18,course:"ISE"},
    {id:4,name:"pavan",age:18,course:"ISE"},
]

const server=http.createServer((req,res)=>{
    if(req.url=='/'&& req.method=='GET'){
        res.writeHead(2000,{'content-type':'application/json;'})
        res.end(JSON.stringify(students))

    }
})

server.listen(3001,()=>{
    console.log('server is running on port 3001');
})