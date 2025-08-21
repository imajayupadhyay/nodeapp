require('http')
.createServer(
    (req,res)=>{
        res.end(req.url==='/' ? 'hello world dear' : 'not found');
    }
)
.listen(3000, ()=>console.log('http://localhost:3000'));