const express = require("express")
const multer = require("multer")
const uploadFile = require("./services/storage.service")
const postModel = require("./models/post.models")
const  cors = require("cors")

const app = express()
app.use(express.json())
app.use(cors())

const upload = multer({storage: multer.memoryStorage()})

app.post("/create-post", upload.single("image"), async(req,res)=>{
 const result = await uploadFile(req.file.buffer)

 const post = await postModel.create({
    image: result.url,
    caption: req.body.caption
 })

 return res.status(201).json({
    message: "image created successfully",
    post
 })

})

app.get("/post", async(req,res)=>{
    const post = await postModel.find();


    return res.status(201).json({
         message: "post fetched sucessfully",
         post
    })


})

module.exports = app