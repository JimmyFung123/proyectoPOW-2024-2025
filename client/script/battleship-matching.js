const socket = new WebSocket("ws://localhost:3000/batalla");

console.log(socket.url);

socket.addEventListener("open",function(event){
    console.log("Connected to server");
})
socket.addEventListener("message",function(event){
    const message = JSON.parse(event.data);
    console.log("Received message:",message);
})
socket.addEventListener("close",function(event){
    console.log("Disconnected from server");
});

const boton = document.getElementById("btn-1");
const input = document.getElementById("nickname-input");
const nicknameForm = document.getElementById("name-form");

const chooser = document.getElementById("chooser");
const creator = document.getElementById("creator");

let username = "No tiene nombre";

boton.addEventListener("click",function(event){
    event.preventDefault();
    if(input.value){
        nicknameForm.style.visibility = 'hidden';
        chooser.style.visibility = 'visible';
        username = input.value.trim();
    }
})

const btnCreate = document.getElementById("create-game");
const btnJoin = document.getElementById("join-game");
const btnCancel = document.getElementById("btn-3");


const gameIdSpan = document.getElementById("game-id");
let gameId = "";

btnCreate.addEventListener("click",function(event){
    event.preventDefault();
    socket.send(JSON.stringify({ type: 'create', playerName: username }));
    socket.addEventListener("message",function(event){
        let message = {};
        message = JSON.parse(event.data);
        gameId = message.gameId;
        chooser.style.visibility = 'hidden';
        matching.style.visibility = 'hidden';
        creator.style.visibility = 'visible';
        gameIdSpan.innerText = gameId;
        btnCancel.addEventListener("click",function(event){
            event.preventDefault();
            socket.send(JSON.stringify({ type: 'leave', gameId}));
            window.location.reload();
        });
    })
})

const joined = document.getElementById("joined");
const matching = document.getElementById("matching");

btnJoin.addEventListener("click",function(event){{
    event.preventDefault();
    chooser.style.visibility = 'hidden';
    creator.style.visibility = 'hidden';
    joined.style.visibility = 'visible';
}});

const btnJoinConfirm = document.getElementById("btn-4");
    btnJoinConfirm.addEventListener("click",function(event){
        event.preventDefault();
        let inputId = document.getElementById("game-id-input").value.trim();
        console.log(inputId);
        if(inputId){
            socket.send(JSON.stringify({ type: 'join', gameId: inputId, playerName: username }));
            socket.addEventListener("message",function(event){
                let message = {};
                message = JSON.parse(event.data);
                if(message.message === "Game not found"){
                    alert("Game not found");
                }else if(message.message === "Game is full"){
                    alert("Game is full");
                }else{
                    joined.style.visibility = 'hidden';
                    matching.style.visibility = 'visible';
                    const btnCancelJoin = document.getElementById("btn-2");
                    btnCancelJoin.addEventListener("click",function(event){
                        event.preventDefault();
                        socket.send(JSON.stringify({ type: 'leave', gameId: inputId}));
                        window.location.reload();
                    })
                }
            });
        }
    });

const btnReturnChooser = document.getElementById("btn-5");

btnReturnChooser.addEventListener("click",function(event){
    event.preventDefault();
    joined.style.visibility = 'hidden';
    creator.style.visibility = 'hidden';
    matching.style.visibility = 'hidden';
    chooser.style.visibility = 'visible';
});

const btnStart = document.getElementById("btn-start");
btnStart.addEventListener("click",function(event){
    event.preventDefault();
    if(!gameId){
        alert("No hay un juego creado. Por favor, crea un juego primero.");
        return;
    }
    socket.send(JSON.stringify({ type:'start', gameId }));
    socket.addEventListener("message",function(event){
        let message = {};
        message = JSON.parse(event.data);
        if(message.message === "Game not found"){
            alert("Game not found");
            console.log("Game not found");
            gameIdSpan.innerText = gameId;
        }else if(message.message === "Game already started"){
            //alert("Game already started");
            console.log("Game already started");
            gameIdSpan.innerText = gameId;
        }else if(message.message === "Not enough players to start"){
            alert("Not enough players to start");
            console.log("Not enough players to start");
            gameIdSpan.innerText = gameId;
        }else{
            alert("Game Started");
        }
    });
});

function generarTablaJugador1(){
    const div = document.getElementById("boards-1");
    let numCol = 0;
    let numRow = 1;
    let num = 0;
    let num2 = 0;
    const idArrayHeader = ["p1@","p1@a","p1@b","p1@c","p1@d","p1@e","p1@f","p1@g","p1@h","p1@i","p1@j"];
    const letterArrayHeader = ["A","B","C","D","E","F","G","H","I","J"];
    for(i=0;i<11;i++){
        if(i==0){
            for(j=0;j<11;j++){
                const div1 = document.createElement("div");
                div1.setAttribute("class","game board header ally row-0 col-"+numCol);
                div1.setAttribute("id",idArrayHeader[num]);
                if(j>0){
                    div1.innerHTML = letterArrayHeader[num];
                    num++;
                }
                div.appendChild(div1);
                numCol++;
            }
            num=1;
            numCol=0;
        }

        if(i>0){
            for(j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header ally row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div1.innerHTML = num;
                    div.appendChild(div1);
                }
                else if(j>0){
                    div1.setAttribute("class","position row-"+numRow+" col-"+numCol);
                    div1.setAttribute("id",idArrayHeader[num2]+num);
                    div.appendChild(div1);
                }
                numCol++;
                num2++;
            }
            numRow++;
            num++;
            numCol=0;
            num2=0;
        }
    }
}

function generarBarcosPosicion(posicion,letras,numeros,tipoDeBarco){
    if(posicion == "horizontal"){
        num=0;
        numTitle=1;
        if(tipoDeBarco == "destructor"){
            for(i=0;i<2;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","destroyer","title-"+numTitle);
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "submarino"){
            for(i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","submarine","title-"+numTitle);
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "crusero"){
            for(i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","cruiser","title-"+numTitle);
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "acorazado"){
            for(i=0;i<4;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","battle","title-"+numTitle);
                num++;
                numTitle++;
            } 
        }
        else if(tipoDeBarco == "portaaviones"){
            for(i=0;i<5;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","aircraft","title-"+numTitle);
                num++;
                numTitle++;
            } 
        }
    }
    else if(posicion == "vertical"){
        num=0;
        numTitle=1;
        if(tipoDeBarco == "destructor"){
            for(i=0;i<2;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","destroyer","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "submarino"){
            for(i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","submarine","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "crusero"){
            for(i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","cruiser","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "acorazado"){
            for(i=0;i<4;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","battle","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            } 
        }
        else if(tipoDeBarco == "portaaviones"){
            for(i=0;i<5;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","aircraft","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            } 
        }
    }
}

function generarTodosLosBarcos(){
    //generarBarcosPosicion("horizontal",["a","b"],"2","destructor");
    generarBarcosPosicion("vertical","a",["3","4"],"destructor");
    generarBarcosPosicion("horizontal",["a","b","c"],"6","submarino");
    generarBarcosPosicion("vertical","g",["3","4","5"],"crusero");
    generarBarcosPosicion("vertical","i",["6","7","8","9"],"acorazado");
    generarBarcosPosicion("horizontal",["d","e","f","g","h"],"1","portaaviones");
}

generarTablaJugador1();
generarTodosLosBarcos();