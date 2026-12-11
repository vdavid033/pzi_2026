const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.get('/getknjige', (request, response) => {
    const data = request.body;
    console.log(data);
    return response.send(data);
});

app.post('/addknjiga', (request, response) => {
    const data = request.body;
    console.log(data.autor);
    console.log(data.naslov);
    return response.send('POST metoda -> Add '+data.autor+" "+data.naslov);
});
app.put('/updateknjiga', (request, response) => {
    const data = request.body;
    console.log(data.autor);
    console.log(data.naslov);
    return response.send('PUT metoda -> Change '+data.autor+" "+data.naslov);
});
app.delete('/deleteknjiga', (request, response) => {
    const data = request.body;
    console.log('Delete '+data.id);
    return response.send('Delete '+data.id);
});
app.get('/hello', (request, response) => {
    return response.send('Hello world');
});

app.listen(port, function () {
    console.log('Node app is running on port '+ port);
});
