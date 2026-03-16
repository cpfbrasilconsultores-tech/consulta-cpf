const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const db = new sqlite3.Database("database.db");

app.use(cors());
app.use(express.json());
app.use(express.static("./"));

db.run(`
CREATE TABLE IF NOT EXISTS pessoas(
id INTEGER PRIMARY KEY AUTOINCREMENT,
cpf TEXT,
nascimento TEXT,
nome TEXT,
cidade TEXT
)
`);

app.post("/api/cadastrar",(req,res)=>{

const {cpf,nascimento,nome,cidade} = req.body;

db.run(
"INSERT INTO pessoas (cpf,nascimento,nome,cidade) VALUES (?,?,?,?)",
[cpf,nascimento,nome,cidade],
err=>{
if(err) return res.status(500).json({erro:"Erro ao salvar"});
res.json({ok:true});
}
);

});

app.post("/api/consultar",(req,res)=>{

const {cpf,nascimento} = req.body;

db.get(
"SELECT * FROM pessoas WHERE cpf=? AND nascimento=?",
[cpf,nascimento],
(err,row)=>{
if(!row) return res.status(404).json({erro:"Registro não encontrado"});
res.json(row);
}
);

});

app.get("/api/listar",(req,res)=>{

db.all("SELECT * FROM pessoas",(err,rows)=>{

if(err) return res.status(500).json({erro:"Erro ao buscar dados"});

res.json(rows);

});

});

app.listen(3000,()=>{
console.log("Servidor rodando em http://localhost:3000");
});