var http=require('http')
var fs=require('fs')
var url =require('url')
const { parse } = require('path')

// http.createServer(server).listen(256)

// function server(req,res){
//     res.write('hello world')
//     res.end()
// }

// OR

// http.createServer(function server(req,res){

//     fs.readFile('sampleHtml.html',function(err,data){
//         res.writeHead(200,{'Content-Type':'text/html'})
//         res.write(data)
//         res.end()
//     })

   
// }).listen(256)

// for adding css file

http.createServer(function server(req,res){

    var q=url.parse(req.url,true)
    // console.log(q.path);

    if (q.pathname === '/' || q.pathname=== '/sampleHtml.html') {
        // Serve HTML
        fs.readFile('sampleHtml.html', function (err, data) {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.write(data);
            res.end();
        });

        // cant req css and html page in same condition
    } else if (q.pathname === '/style.css') {
        // Serve CSS
        fs.readFile('style.css', function (err, data) {
            res.writeHead(200, { 'Content-Type': 'text/css' });
            res.write(data);
            res.end();
        });
    } else if (q.pathname === '/form') {
        // form page
        fs.readFile('form.html', function (err, data) {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.write(data);
            res.end();
        });
    } else if (q.pathname === '/submit') {
        // submit
            console.log(q.query);
            res.write('<h1>'+q.query.name +'<h1>');
            res.end();
       
    } 
}).listen(256)
