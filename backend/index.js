const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql");
const cors = require("cors");
const app = express();
const port = 3000;
app.use(bodyParser.json());
app.use(cors({"origin":"*"}))

const conn = mysql.createConnection({
    host:"ucka.veleri.hr",
    database:"pzi",
    user:"pzi",
    password:"11"
})

conn.connect((err) => {
    if (err) {
        console.err("Greška");
    }
    console.log("Spajanje na DB");
});

app.get('/api/dohvati_knjige', (request, response) =>{
    conn.query("SELECT * FROM knjiga", (error, results) => {
        if (error) {
        console.log(error)
        }
        return response.send(results);
    });
})

app.get('/api/dohvati_knjige/:id', (request, response) =>{
    const id = request.params.id;
    conn.query("SELECT * FROM knjiga WHERE id = ?", [id], (error, results) => {
        if (error) {
        console.log(error)
        }
        return response.send(results);
    });
})

app.post('/api/unesi_knjigu', (request, response) =>{
    const naslov = request.body.naslov;
    const autor = request.body.autor;
    const slika = request.body.slika;
    
    conn.query("INSERT INTO knjiga VALUES(NULL,?,?,?);", [naslov, autor,slika], (error, results) => {
        if (error) {
        console.log(error)
        }
        return response.send(results);
    });
})

app.put('/api/azuriraj_knjigu/:id', (request, response) =>{
    const id = request.params.id;
    const naslov = request.body.naslov;
    const autor = request.body.autor;
    const slika = request.body.slika;
    
    conn.query("UPDATE knjiga SET naslov=?, autor=?, slika=? WHERE id=?;", [naslov, autor,slika,id], (error, results) => {
        if (error) {
        console.log(error)
        }
        return response.send(results);
    });
})
//UPDATE `knjiga` SET naslov="neki naslov", autor="neki autor" WHERE id=5;
app.get('/api/hello/:msg', (request, response) => {
    console.log("Hello!");
    let poruka = request.params.msg;
    return response.send('Hello world '+poruka);
});

app.post('/api/hello/:msg', (request, response) => {
    console.log("Hello!");
    let poruka = request.params.msg;
    let datum = request.body.datum;

    return response.send('Hello world '+poruka+" "+datum);
});

app.get('/bravo', (request, response) => {
    return response.send('Bravo!');
});

app.get('/datum', (request, response) => {
    return response.send(Date.now());
});

app.get('/id_korisnika/:id', (request, response) => {
    const id = request.params.id;
    return response.send('Korisnički id je '+id);
});

app.post('/dodaj_korisnika', (request, response) => {
    //const id = request.params.id;
    const data = request.body;
    const ime = data.ime;
    const prezime = data.prezime;
    return response.send('Podaci su '+ime+' '+prezime);
});

app.put('/azuriraj_korisnika/:id', (request, response) => {
    const id = request.params.id;
    const data = request.body;
    const ime = data.ime;
    const prezime = data.prezime;
    return response.send('Podaci su '+ime+' '+prezime+ ' '+id);
});
app.listen(port, function () {
    console.log('Node app is running on port '+ port);
});
