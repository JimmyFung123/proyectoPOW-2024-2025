function connectWebSocket(){
    const socket = new WebSocket("ws://127.0.0.1:3000");

    socket.addEventListener("open",function(event){
        console.log("Connected to server");
        sessionStorage.setItem('wsConnected', true);
    })

    socket.addEventListener("message",function(event){
        const message = JSON.parse(event.data);
        console.log(message);
    })

    socket.addEventListener("close",function(event){
        console.log("Disconnected from server");
        sessionStorage.removeItem('wsConnected');
    });
}

window.onload = () =>{
    if(sessionStorage.getItem('wsConnected')){
        connectWebSocket();
    }else{
        connectWebSocket();
    }
}

const boton1 = document.getElementById("btn-1");
const boton2 = document.getElementById("btn-2");
const boton3 = document.getElementById("btn-3");
const boton4 = document.getElementById("btn-4");

boton1.addEventListener('click', function(event) {
    window.location.href = "../html/batteships matchmaking.html";
});

boton2.addEventListener('click', function(event) {
    window.location.href = "../html/batteships matchmaking.html";
});

boton3.addEventListener('click', function(event) {
    window.location.href = "../html/batteships matchmaking.html";
});

boton4.addEventListener('click', function(event) {
    window.location.href = "../html/batteships matchmaking.html";
});