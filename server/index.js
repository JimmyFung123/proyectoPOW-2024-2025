import express from 'express';
import logger from 'morgan';
import {Server} from 'socket.io';
import {createServer} from 'node:http';
import webSocket, { WebSocketServer } from "ws";
import { join } from 'node:path';

const app = express();

app.use(logger('dev'));
/*app.use(express.static('client/images'));
app.use(express.static('client/css'));
app.use(express.static('client/javascript'));*/

const wss = new WebSocketServer({ port: 3000 });

let limite = 0;

let nombre = "";

let jugadores = [];

wss.on("connection", function connection(ws) {
    console.log("a new user is connected");
    limite++;

    if(limite > 4){
        ws.send("El límite de jugadores alcanzado, por favor espere.");
        ws.close();
        console.log("limite excedido");
        limite--;
        return;
    }

    ws.on("message", function message(data) {
        console.log("received: %s", data);
        let nombre = data.toString("utf-8");
        //ws.send(JSON.stringify(nombre));
        wss.clients.forEach(client => {
            if(client.readyState === webSocket.OPEN){
                client.send(JSON.stringify(nombre));
            }
        });
    });

    ws.on("close", function close() {
        limite--;
        console.log("a user is disconnected");
        console.log(limite);
    });

    console.log(limite);
});

const server = createServer(app);
//const io = new Server(server);

/*io.on('connection',(socket)=>{
    console.log('A user connected');
    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });

    socket.on('chat message',(msg)=> {
        console.log('message: '+msg);
    });
})*/

app.get('/', (req, res) =>{
    res.sendFile(process.cwd() + '/client/html/batteships-menu.html');
})

app.get('/matching', (req, res) =>{
    res.sendFile(process.cwd() + '/client/html/batteships matchmaking.html');
})

/*server.listen(3000, () => {
    console.log(`Server is running on port `);
})*/

