import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended: true}));

let posts = []

app.get("/", (req,res) => {
    res.render("index.ejs", {
        posts : posts
    });
});

app.post("/submit", (req,res) => {
    const title= req.body["Header"];
    const content = req.body["Content"];
    const fname = req.body["Fname"];
    const lname = req.body["Lname"];
     posts.push({Header : title, Content : content, Fname : fname, Lname : lname});
     res.redirect("/");
});

app.post("/delete", (req,res) => {
    const silinecek = req.body.postIndex;
    posts.splice(silinecek);
    res.redirect("/")
})

app.get("/edit/:id", (req,res) => {
    const index = Number(req.params.id);
    const Posttoedit = posts[index];
    res.render("edit.ejs", {
        post : Posttoedit,
        index : index
    });
});

app.post("/update", (req,res) => {
    const index = req.body.index;
    posts[index] = {
        Fname : req.body.Fname,
        Lname : req.body.Lname,
        Header : req.body.Header,
        Content : req.body.Content
    };
    res.redirect("/");
});


app.listen(port, () => {
    console.log(`Connected to Port ${port}`)
})


