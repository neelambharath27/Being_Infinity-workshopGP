var express=require("express");
var app=express();
var port=process.env.PORT || 8080;
app.use(express.static("frontend"));
app.listen(port,function(){
    console.log("server is running on the port:http://localhost:" +port);
});