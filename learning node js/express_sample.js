const express=require('express')
const path=require('path')

const app=express()

app.use(express.urlencoded({ extended: true })); // add this above the POST route

app.use(function(req,res,next){
    console.log('start');
    next()
})

app.get('/',function(req,res){
    res.send('hell7o suiii')
})

app.use(express.static(__dirname)); //for getting css file


app.get('/feedback',(req,res,)=>{
    res.sendFile(path.join(__dirname,'sampleHtml.html'))
    console.log('middle');
   
})

app.use(function(req,res,next){
    console.log('end');
    next()
})
app.post('/feedback',(req,res)=>{
    console.log("Form Submitted:", req.body);  // see form data in terminal
    res.send(`Thanks ${req.body.fullname}, your feedback is recorded!`);
})

app.listen(2500,function(){
    console.log('server started');
})