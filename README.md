# Instrucciones para el Taller 3 y 4

## Requisitos Previos

- Asegúrate de tener Node.js instalado en tu sistema.
- Asegúrate de tener Visual Studio Code (VSCode) instalado.
- Instala la extensión Live Server en VSCode.

## Instrucciones para Ejecutar el Proyecto

1. **Abrir Terminal en VSCode**:
   - Abre Visual Studio Code.
   - Abre una nueva terminal en VSCode y en el directorio donde descargó el proyecto.

2. **Iniciar el Servidor**:
   - Ejecuta el siguiente comando en la terminal:
     npm run dev

3. **Abrir el Archivo `batteships matchmaking.html`**:
   - Tienes dos opciones para abrir el archivo:
     1. Usar Live Server (una extensión de VSCode):
        - Haz clic derecho en el archivo `batteships matchmaking.html` y selecciona `Open with Live Server`.

4. **Conectar Jugadores**:
   - Abre dos pestañas del navegador con el archivo `batteships matchmaking.html` cargado.
   - Llena el formulario del nickname del juego para avanzar en las opciones de juego.
   - En una de las pestañas, un jugador debe crear la partida pulsando el boton create. Esto generará un código alfanumérico.
   - El otro jugador en la otra pestaña debe unirse a la partida pulsando el boton  ingresando el código alfanumérico proporcionado.
   - Puedes comprobar la conexión abriendo las herramientas de desarrollo del navegador (clic derecho en la página y seleccionar `Inspeccionar`), y verificando los mensajes en la consola que se envían a través del WebSocket.

## Limitación de Jugadores
- No se pueden conectar más de 4 jugadores porque el juego esta diseñado para un minimo de 2 jugadores en la partida y un máximo de hasta 4.

## Aclaraciones
- No pudimos terminar el modo torneo 

- El power up de aircraft Strike no funciona porque no pudimos terminarlo

- las funcion basica de disparar y ganar y perder funcionan 
