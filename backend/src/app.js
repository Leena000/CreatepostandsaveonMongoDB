const express = require('express');
const multer = require('multer');
const uploadFile = require('./services/storage.service');
const postModel = require('./models/post.model');
const app = express();
const upload = multer({storage: multer.memoryStorage()});
const cors = require('cors');

app.use(cors());

app.use(express.json());
app.post('/create-post', upload.single('Image'),async(req, res) => {
console.log(req.body);
console.log(req.file);
const result = await uploadFile(req.file.buffer);
const post = await postModel.create({
    image : result.url,
    caption : req.body.caption
})
res.status(201).json({message: "Post created sucessfully"});
});
app.get('/posts', async(req, res) => {
    const posts = await postModel.find();
    res.status(200).json({posts})

})

module.exports = app;
