//Load Packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

//Create Express APP
const app = express();
app.use(express.json());
app.use(cors());

//database connect
mongoose.connect("mongodb://127.0.0.1:27017/bit")
.then(() =>console.log("BIT MongoDB Connected"))
.catch(err => console.log("Connection Error:",err))

//model+schema
const Person = mongoose.model("Person",new mongoose.Schema({name:String, age:Number,email:String,dept:String,phone:Number,add:String,year:Number}),"students");

//Read Route
app.get("/",async(_req,res) => {
    try{
        const people = await Person.find().sort({name:1});
        res.json(people);
    }catch(e){
            res.status(500).json({error:e.error})
         }
});

//Create Route
app.post("/",async(req,res)=>{
    try{
        const people =await Person.create({
            name:req.body.name,
            age:Number(req.body.age),
            email:req.body.email,
            dept:req.body.dept,
            phone:Number(req.body.phone),
            add:req.body.add,
            year:Number(req.body.year)
        });
        res.status(201).json(people);
    }catch(e){
        res.status(500).json({error:e.message});
    }
})
//update route
app.put("/:id",async(req,res) =>{ //:id for print that id value also
    try{
        const updated = await Person.findByIdAndUpdate(
            req.params.id,
            {
                name:req.body.name,
                age:Number(req.body.age),
                email:req.body.email,
                dept:req.body.dept,
                phone:Number(req.body.phone),
                add:req.body.add,
                year:Number(req.body.year)
            },
            {new:true} //it return the new updated value
        );
        if (!updated) 
            return res.status(400).json({error:"not found"});
        res.json(updated);
    }catch(e){
        res.status(400).json({error:e.message});
    }
}) 

//Delete CRUD
app.delete("/:id",async(req,res)=>{
    try{
        const deleted =await Person.findByIdAndDelete(req.params.id);
        if(!deleted) 
            return res.status(404).json({error:"Not Found"});
        res.json({ok:true});
    }catch(e){
        res.status(400).json({error:e.message});
    }
});


//start server
app.listen(4000,() => console.log("server is running in http://localhost:4000"));

