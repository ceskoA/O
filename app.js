const express = require("express");
const path = require('path');
const Database = require('better-sqlite3');

const app = express();
const db = new Database('baza.db');
app.use(express.urlencoded({extended : true}));
app.set('view engine', 'ejs');

app.get('/', (req,res) =>{
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get("/student", (req,res) =>{
    const student = db.prepare('SELECT * FROM student').all();
    res.render('studenti', {student});
});

app.post("/student", (req,res) =>{
    const {ime, email} = req.body;
    db.prepare('INSERT INTO student (ime, email) VALUES (?, ?)').run(ime, email);
    res.redirect("/student");
});


app.post('/student/:id/obrisi', (req, res)=>{
    db.prepare('DELETE FROM student WHERE id = ?').run(req.params.id);
    res.redirect("/student");
});

app.get('/student/:id/edit', (req, res)=>{
    const student = db.prepare('SELECT * FROM student  WHERE id = ?').get(req.params.id);
    res.render('edit', {student});
});

app.post('/student/:id/edit', (req, res)=>{
    const {ime, email} = req.body;
    db.prepare('UPDATE student SET ime=?, email=? WHERE id=?').run(ime, email, req.params.id);
    res.render()
});
app.listen(3000, ()=>console.log("Port 3000"));