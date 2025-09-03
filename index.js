import express from "express"
import bodyParser from "body-parser";
import axios from "axios";
import pg from "pg";
const app=express();

const db=new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "again",
  password: "2125",
  port: 5432,
});
const db2=new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "waghodia",
  password: "2125",
  port:5432,
});
db2.connect()
db.connect()
let details=[
  {name:"Rishabh Jha",email:"rishabhjha@212154"},
];
let parul=[
  {email:"rishabhjha@2125",phone:'1234567890',password:'1234567890'},
];

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static("public"));

app.get("/",(req,res) => {
    res.render("index.ejs");
});

app.get("/login",async (req,res) => {
  try{
    const university= await db2.query("SELECT * FROM PARUL ORDER BY EMAIL ASC");
    parul=university.rows;
    res.render("login.ejs",{parul:parul});
  }catch(error){
    console.log("error showing");
  };
});
app.post("/another",async(req,res)=>{
  try{
    await db2.query("INSERT INTO PARUL(EMAIL, PHONE, PASSWORD) VALUES ($1, $2, $3)", [req.body.email, req.body.phone, req.body.password]);
    res.redirect("/login");
  }catch(error){
    console.log("error showing");
  };
});

app.get("/signin",async(req,res)=>{
  try{
    const result= await db.query("SELECT * FROM DETAILS ORDER BY NAME ASC");
    details=result.rows;
    res.render("signin.ejs",{details: details});
  }catch(error){
    console.log(err);
  }
});
app.post("/add",async(req,res)=>{
  try{
  await db.query("INSERT INTO DETAILS (NAME, EMAIL) VALUES ($1, $2)", [req.body.name, req.body.email]);
  res.redirect("/signin");
}catch(err){
  console.log(err);
};
});
app.get("/fashion",(req,res)=>{
    res.render("fashion.ejs");
});

app.get("/Men's",(req,res)=>{
    res.render("Men's.ejs");
});
app.get("/weather",(req,res)=>{
    res.render("weather.ejs");
});

app.get("/mobile",(req,res)=>{
    res.render("mobile.ejs");
});

app.get("/women",(req,res)=>{
    res.render("women.ejs");
});
app.get("/index",(req,res)=>{
    res.render("index.ejs");
});
app.get("/cart",(req,res)=>{
    res.render("cart.ejs");
});
app.get("/kid",(req,res)=>{
    res.render("kid.ejs");
});
app.get("/forget",(req,res)=>{
    res.render("forget.ejs");
});
app.get("/electronics",(req,res)=>{
  res.render("electronics.ejs");
});
app.get("/grocery",(req,res)=>{
  res.render("grocery.ejs");
});
app.get("/beauty",(req,res)=>{
  res.render("beauty.ejs");
});

let quiz = [
  { country: "France", capital: "Paris" },
  { country: "United Kingdom", capital: "London" },
  { country: "United States of America", capital: "New York" },
];

let totalCorrect = 0;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let currentQuestion = {};

// GET home page
app.get("/", async (req, res) => {
  totalCorrect = 0;
  await nextQuestion();
  console.log(currentQuestion);
  res.render("index.ejs", { question: currentQuestion });
});

// POST a new post
app.post("/submit", (req, res) => {
  let answer = req.body.answer.trim();
  let isCorrect = false;
  if (currentQuestion.capital.toLowerCase() === answer.toLowerCase()) {
    totalCorrect++;
    console.log(totalCorrect);
    isCorrect = true;
  }

  nextQuestion();
  res.render("index.ejs", {
    question: currentQuestion,
    wasCorrect: isCorrect,
    totalScore: totalCorrect,
  });
});

async function nextQuestion() {
  const randomCountry = quiz[Math.floor(Math.random() * quiz.length)];

  currentQuestion = randomCountry;
}
app.get("/stocks",(req,res)=>{
  res.render("stocks.ejs");
});


// app.get("/",async(req,res)=>{
//     try{const result=await axios.get("https://secrets-api.appbrewery.com/random");
//     res.render("index.ejs",{secret: result.data.secret , user: result.data.username});
//     }catch(error){
//         console.log("error.response.data");
//         res.status(500);
//     }
// });

app.listen(3000,()=>{
    console.log("3000 is the working server");
});

