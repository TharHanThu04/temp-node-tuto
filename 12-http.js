const http = require('http')
const server = http.createServer((req, res)=>{
if(req.url === '/'){
    res.end('Welcome to my homepage')
}
if(req.url === '/about'){
    res.end('This is our short history')
}
res.end(`
    <h1>Oopps</h1>
    <p>We can't seem to find the page you're looking for</p>
    <a href ="/">back home</a>`)
})
server.listen(5000)