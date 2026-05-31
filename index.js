import express from "express";
import methodOverride from "method-override";

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");

let posts = [
  {
    id: "1",
    title: "Don't eat my pancreas",
    content:
      "Welcome to my new blog app! This is created using Node, Express, and EJS",
  },
];

// Home
app.get("/", (req, res) => {
  res.render("index.ejs", { posts });
});

// Create (Form Page)
app.get("/posts/new", (req, res) => {
  res.render("create.ejs");
});

// Create (Submit Form)
app.post("/posts", (req, res) => {
  const { title, content } = req.body;
  const newPost = {
    id: Date.now().toString(),
    title: title,
    content: content,
  };
  posts.push(newPost);
  res.redirect("/");
});

// Update (Form Page)
app.get("/posts/:id/edit", (req, res) => {
  const post = posts.find((post) => post.id === req.params.id);
  if (post) {
    res.render("edit.ejs", { post: post });
  } else {
    res.status(404).send("Post not found");
  }
});

// Update (Submit Form)
app.put("/posts/:id", (req, res) => {
  const post = posts.find((post) => post.id === req.params.id);
  if (post) {
    post.title = req.body.title;
    post.content = req.body.content;
    res.redirect("/");
  } else {
    res.status(404).send("Post not found");
  }
});

// Delete
app.delete("/posts/:id", (req, res) => {
  posts = posts.filter((post) => post.id !== req.params.id);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on PORT: ${port}`);
});
