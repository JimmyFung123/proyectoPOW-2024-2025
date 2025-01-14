const socket = new WebSocket("ws://localhost:3000/batalla");

console.log(socket.url);

socket.addEventListener("open",function(event){
    console.log("Connected to server");
})
socket.addEventListener("message",function(event){
    const message = JSON.parse(event.data);
    if(message.type === "gameStarted"){
        cambioDeEscenario();
    }
    console.log("Received message:",message);
})

socket.addEventListener("error",function(){
    console.error("WebSocket error");
    socket.close();
});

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
            //alert("Game Started");
            cambioDeEscenario();
        }
    });
});

function cambioDeEscenario(){
    let etiquetasSection = document.getElementById("ship-strategy");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("power-ups-info");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("name-form");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("chooser");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("creator");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("joined");
    etiquetasSection.remove();

    etiquetasSection = document.getElementById("matching");
    etiquetasSection.remove();

    const etiquetaMain = document.getElementById("main");

    etiquetasSection = document.createElement("section");
    etiquetasSection.setAttribute("class","player-1 ships section");

    let etiquetasContent = document.createElement("h2");
    etiquetasContent.innerText = "All ships status";
    etiquetasSection.appendChild(etiquetasContent);

    etiquetasContent = document.createElement("ol");
    etiquetasContent.setAttribute("class","player-1 ships status list");
    etiquetasSection.appendChild(etiquetasContent);

    let barcos = ["destroyer","submarine","cruiser","battleship","aircraft-carrier"];

    let barcosH3 = ["Destroyer ship","Submarine","Cruiser ship","Battle ship","Aircraft carrier"];

    let links = ["/client/images/ship5.png","/client/images/ship4.png","/client/images/ship3.png","/client/images/ship1.png","/client/images/ship0.png" ];

    let num = 0;
    let num2 = 4;

    for(let i=0;i<5;i++){
        let etiquetasListar = document.createElement("li");
        etiquetasListar.setAttribute("class","ships "+barcos[num]);
        let etiquetasEnListar = document.createElement("h3");
        etiquetasEnListar.innerText = barcosH3[num];
        etiquetasListar.appendChild(etiquetasEnListar);
        etiquetasEnListar = document.createElement("p");
        etiquetasEnListar.setAttribute("class","damage-indicator");
        etiquetasEnListar.innerText = "no damage";
        etiquetasListar.appendChild(etiquetasEnListar);
        etiquetasEnListar = document.createElement("img");
        etiquetasEnListar.setAttribute("id","ship-"+num2);
        etiquetasEnListar.setAttribute("src",links[num]);
        etiquetasEnListar.setAttribute("alt",barcos[num]);
        etiquetasListar.appendChild(etiquetasEnListar);
        etiquetasContent.appendChild(etiquetasListar);
        num++;
        num2--;
    }
    etiquetaMain.appendChild(etiquetasSection);

    etiquetasSection = document.createElement("section");
    etiquetasSection.setAttribute("class","player-1 power ups section");

    etiquetasContent = document.createElement("h2");
    etiquetasContent.innerHTML = "Special Attacks points:<span>0</span>";
    etiquetasSection.appendChild(etiquetasContent);

    etiquetasContent = document.createElement("ul");
    etiquetasContent.setAttribute("class","power ups option");
    etiquetasSection.appendChild(etiquetasContent);

    let powerUps = ["power-up sonar","power-up aircraft-strike","power-up sea-mine","power-up defensive-shield","power-up cruiser-misile","power-up fast-repair","power-up emp-strike"];

    let powerType = ["Sonar ","Aircraft Strike ","Sea Mine ","Defensive Shield ","Cruiser Misile ","Fast Repair ","EMP Strike "];

    let points = ["5","10","5","15","15","10","25"];

    num = 0;

    for(let i=0;i<7;i++){
        let etiquetasListar = document.createElement("li");
        etiquetasListar.setAttribute("class",powerUps[num]);
        let etiquetasEnListar = document.createElement("button");
        etiquetasEnListar.setAttribute("class","power-up-buttons");
        etiquetasEnListar.innerHTML = powerType[num];
        let etiquetasSpan = document.createElement("span");
        etiquetasSpan.setAttribute("class","score");
        etiquetasSpan.innerText = points[num];
        etiquetasEnListar.appendChild(etiquetasSpan);
        etiquetasListar.appendChild(etiquetasEnListar);
        etiquetasContent.appendChild(etiquetasListar);
        num++;
    }

    etiquetaMain.appendChild(etiquetasSection);

    const link = document.getElementById("estilos");
    link.removeAttribute("href");
    link.setAttribute("href","/client/styles/battleship1vs3.css");
}

function generarTablaJugador1(){
    const div = document.getElementById("boards-1");
    let numCol = 0;
    let numRow = 1;
    let num = 0;
    let num2 = 0;
    const idArrayHeader = ["p1@","p1@a","p1@b","p1@c","p1@d","p1@e","p1@f","p1@g","p1@h","p1@i","p1@j"];
    const letterArrayHeader = ["A","B","C","D","E","F","G","H","I","J"];
    for(let i=0;i<11;i++){
        if(i==0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                div1.setAttribute("class","game board header ally row-0 col-"+numCol);
                div1.setAttribute("id",idArrayHeader[num]);
                div1.setAttribute("ondrop","drop(event)");
                div1.setAttribute("ondragover","allowDrop(event)");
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
            for(let j=0;j<11;j++){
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

function allowDrop(event) {
    event.preventDefault(); // Previene el comportamiento por defecto para permitir el drop
}

function drag(event) {
    event.dataTransfer.setData("text", event.target.id); // Guarda el ID del barco que se está arrastrando
}

function drop(event) {
    event.preventDefault(); // Previene el comportamiento por defecto
    const data = event.dataTransfer.getData("text"); // Obtiene el ID del barco arrastrado
    const shipElement = document.getElementById(data); // Obtiene el elemento del barco

    // Verifica si el espacio donde se suelta está vacío
    if (event.target.classList.contains("position")) {
        // Clona el barco y lo coloca en la posición
        const shipClone = shipElement.cloneNode(true);
        shipClone.removeAttribute("draggable"); // Elimina la capacidad de arrastrar del barco clonado
        event.target.appendChild(shipClone); // Agrega el barco a la posición
    }
}

function generarTablaJugador2(){
    const div = document.getElementById("boards-2");
    let numCol = 0;
    let numRow = 1;
    let num = 0; 
    let num2 = 0;
    const idArrayHeader = ["p2@","p2@a","p2@b","p2@c","p2@d","p2@e","p2@f","p2@g","p2@h","p2@i","p2@j"];
    const letterArrayHeader = ["A","B","C","D","E","F","G","H","I","J"];
    for(let i=0;i<11;i++){
        if(i==0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                div1.setAttribute("class","game board header enemy-1 row-0 col-"+numCol);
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
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header enemy-1 row-"+numRow+" col-"+numCol);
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

function generarTablaJugador3(){
    const div = document.getElementById("boards-3");
    let numCol = 0;
    let numRow = 1;
    let num = 0; 
    let num2 = 0;
    const idArrayHeader = ["p3@","p3@a","p3@b","p3@c","p3@d","p3@e","p3@f","p3@g","p3@h","p3@i","p3@j"];
    const letterArrayHeader = ["A","B","C","D","E","F","G","H","I","J"];
    for(let i=0;i<11;i++){
        if(i==0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                div1.setAttribute("class","game board header enemy-2 row-0 col-"+numCol);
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
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header enemy-2 row-"+numRow+" col-"+numCol);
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

function generarTablaJugador4(){
    const div = document.getElementById("boards-4");
    let numCol = 0;
    let numRow = 1;
    let num = 0; 
    let num2 = 0;
    const idArrayHeader = ["p4@","p4@a","p4@b","p4@c","p4@d","p4@e","p4@f","p4@g","p4@h","p4@i","p4@j"];
    const letterArrayHeader = ["A","B","C","D","E","F","G","H","I","J"];
    for(let i=0;i<11;i++){
        if(i==0){
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                div1.setAttribute("class","game board header enemy-3 row-0 col-"+numCol);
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
            for(let j=0;j<11;j++){
                const div1 = document.createElement("div");
                if(j==0){
                    div1.setAttribute("class","game board header enemy-3 row-"+numRow+" col-"+numCol);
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
            for(let i=0;i<2;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","destroyer","title-"+numTitle);
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "submarino"){
            for(let i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","submarine","title-"+numTitle);
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "crusero"){
            for(let i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","cruiser","title-"+numTitle);
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "acorazado"){
            for(let i=0;i<4;i++){
                let casilla = document.getElementById("p1@"+letras[num]+numeros);
                casilla.classList.add("type","battle","title-"+numTitle);
                num++;
                numTitle++;
            } 
        }
        else if(tipoDeBarco == "portaaviones"){
            for(let i=0;i<5;i++){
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
            for(let i=0;i<2;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","destroyer","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "submarino"){
            for(let i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","submarine","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "crusero"){
            for(let i=0;i<3;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","cruiser","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            }
        }
        else if(tipoDeBarco == "acorazado"){
            for(let i=0;i<4;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","battle","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            } 
        }
        else if(tipoDeBarco == "portaaviones"){
            for(let i=0;i<5;i++){
                let casilla = document.getElementById("p1@"+letras+numeros[num]);
                casilla.classList.add("type","aircraft","title-"+numTitle,"vertical");
                num++;
                numTitle++;
            } 
        }
    }
}

/*function generarTodosLosBarcos(){
    //generarBarcosPosicion("horizontal",["a","b"],"2","destructor");
    generarBarcosPosicion("vertical","a",["3","4"],"destructor");
    generarBarcosPosicion("horizontal",["a","b","c"],"6","submarino");
    generarBarcosPosicion("vertical","g",["3","4","5"],"crusero");
    generarBarcosPosicion("vertical","i",["6","7","8","9"],"acorazado");
    generarBarcosPosicion("horizontal",["d","e","f","g","h"],"1","portaaviones");
}*/

generarTablaJugador1();
//generarTodosLosBarcos();