const express = require('express');
const path = require('path');
const {v4 : uuidv4 } = require('uuid');
const methodOverride = require('method-override');

const app = express();

let port = 8080;
app.use(methodOverride('__method'))

app.use(express.urlencoded({extended : true}));

app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));



let posts = [
    {   id : uuidv4(),
        username : "apnacollege",
        content : "I love coding"
    },
    {
        id : uuidv4(),
        username : "aman",
        content : "Love Coding"
    },
    {
        id : uuidv4(),
        username : "ravi",
        content : "happy hunk!"
    }
];


// viewing all posts

app.get("/posts", (req, res) => {
    // res.send("server is working")
    res.render("index.ejs",{ posts })
});

// create route : create a new post

// will have 2 routes
// serve the form   ( get req)
// add the new post (post req)

app.get("/posts/new", (req, res) =>  {
    console.log("new post form rendering")
    res.render("new.ejs")
})

app.post("/posts", (req, res) =>  {
    console.log(req.body)
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({ "id" : id, "username" : username, "content" : content});
    console.log(posts);
    console.log('post created')
    res.redirect('/posts')
})

// veiwing particular post say of id = x

app.get('/posts/:id', (req, res) => {
    let {id} = req.params;
    let post =  posts.find( (p)=> id===p.id );
    res.render("post.ejs", {post })

})

// Update a speciffic POST Route (content);

app.get('/posts/:id/edit', (req, res) => {
    console.log("edit form fetched")
    let { id } = req.params;
    let post =  posts.find( (p)=> id===p.id );
    res.render("editForm.ejs", {post});
})

app.patch("/posts/:id",(req, res) => {
    console.log("editting submitted")
    let { id } = req.params;
    console.log(id);
    let newContent = req.body.content;
    console.log(newContent);
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    console.log("editting completed")
    // res.send(`patch request working `);
    res.redirect('/posts');
})


// Delete Post Route

app.delete('/posts/:id', (req, res) => {
    console.log("delete req received!");
    let {id} = req.params;
    posts =  posts.filter( (p)=> id !==p.id );
    res.redirect('/posts');
})

app.listen(port, () => {
    console.log("listening on port : 8080");
});

