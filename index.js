const express = require("express");
const app = express();
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override');

const port = 8080;
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, "public")));
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));


let posts = [
  {
    id: uuidv4(),
    name: "kitti",
    image:
      "https://plus.unsplash.com/premium_photo-1677545182067-26ac518ef64f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2F0c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    caption: "Hello do you want meow...",
    like: 200,
  },

  {
    id: uuidv4(),
    name: "Rikki",
    image:
      "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZG9nc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    caption: "Hello do you want Bhau Bhau...",
    like: 1000,
  },

  {
    id: uuidv4(),
    name: "Sheru",
    image:
      "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRvZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    caption: "Aaun kya ? ...",
    like: 6000,
  },

  {
    id: uuidv4(),
    name: "Billo",
    image:
      "https://images.unsplash.com/photo-1577023311546-cdc07a8454d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2F0c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    caption: "Billo pake biilan da ki karegi",
    like: 2000,
  },
];

app.listen(port, () => {
  console.log(`Listening.... ${port}`);
});

app.get("/posts", (req, res) => {
    res.render("home.ejs", {posts});
});

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

app.post("/posts", (req, res)=>{
    let {name, image, caption} = req.body;
    let id = uuidv4();
    let like = Math.floor(Math.random()*2000)+1;
    posts.push({id, name, image, caption, like});
    res.redirect("/posts");
});

app.get("/posts/:id", (req, res)=>{
    let id = req.params.id;
    let post = posts.find((p)=>id == p.id);
    res.render("show.ejs",{post});
});

app.patch("/posts/:id", (req, res)=>{
    let id = req.params.id;
    let newCaption = req.body.caption;
    let post = posts.find((p)=>id == p.id);
    post.caption = newCaption;
    res.redirect("/posts");
});


app.get("/posts/:id/edit",(req, res)=>{
    let id = req.params.id;
    let post = posts.find((p)=>id == p.id);
    res.render("edit.ejs",{post});
});

app.delete("/posts/:id", (req, res)=>{
    let id = req.params.id;
    posts = posts.filter((p)=>id !== p.id);
    res.redirect("/posts");
})