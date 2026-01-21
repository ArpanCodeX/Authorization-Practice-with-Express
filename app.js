const express = require('express');
const chalk = require('chalk');
const path=require('path');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt')
const cookieParser = require('cookie-parser');
const userModel=require("./models/db")
const app = express();

const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine','ejs');

app.use(express.static(path.join(__dirname,'public')));

app.use(cookieParser())

app.get('/',(req,res)=>{
  res.render('index')
})

app.post('/create', (req, res) => {
  let {name,email,password,age}=req.body;
  bcrypt.genSalt(10,(err,salt)=>{
    bcrypt.hash(password,salt, async (err,hash)=>{
          let newUser=await userModel.create({
          name,
          email,
          password:hash,
          age
        })
        var token=jwt.sign({email},'hello')
        res.cookie('token',token)
        res.send(newUser);
    })
  })
});

app.get('/logout',(req,res)=>{
  res.cookie('token',"fuck-off");
  res.redirect('/');
})


app.get('/login',(req,res)=>{
  res.render('login');
})

app.post('/login', async (req, res) => {
  let user= await userModel.findOne({
    email:req.body.email
  })
  bcrypt.compare(req.body.password, user.password, (err, result)=> {
    if(result) {
      res.send("Bohot Badiya");
        var token=jwt.sign({email:user.email},'hello')
        res.cookie('token',token)
    }
      if(!user || !result) res.send("Get Out from Here");
  });
})

app.listen(port, () => {
  console.log(chalk.red(`Server is running on http://localhost:${port}`));
});