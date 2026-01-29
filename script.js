const mongoose=require("mongoose")

const User=require("./userModel")   // import

mongoose.connect("mongodb://127.0.0.1:27017/mygow").then(()=>{
    console.log("connection success using mongoose lib")
}).catch(()=>{
    console.log("Error connection")
})

const myinp=new User({
    sname:"kaviya",
    age:33,
    city:'erode',
    addr:"no.5,main road,main street,karur"
})
myinp.save().then(()=>{
    console.log("success")
}).catch((err)=>{
    console.log("error:",err)
})