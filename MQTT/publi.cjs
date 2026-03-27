const mqtt = require("mqtt");
const readline = require("readline");
const colors = require("@colors/colors");

const client = mqtt.connect("mqtt://localhost:1883");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

client.on("connect", () => {
  console.log("Conectado al Broker mediante el puerto","1883".yellow);
  rl.question("\nIngrese topico: ".italic.cyan, (topico) => {
    
    if (!topico) {
      console.log("\nError al crear topico :(".bold.red);
      rl.close();
      client.end();
      return;
    }else {
      console.log(`\nTopico creado con exito => ${topico.cyan}.`);
    }

    rl.question(
      "\nEscriba el mensaje que quiere enviar en este topico: ".green,
      (mensaje) => {
        console.log("\nMensaje creado con exito.".yellow);

        if (!mensaje) {
          console.log("Error al crear mensaje".bold.red);
          rl.close();
          client.end();
          return;
        }

        client.publish(topico, mensaje, { qos: 1, retain: true }, (err) => {
          if (err) {
            console.error("Error al enviar mensaje:".bold.red, err);
          } else {
            console.log(
              `\nMensaje enviado en ${topico.cyan}: ${mensaje.reset}`.magenta,
            );
          }
          rl.close();
          client.end();
        });
      },
    );
  });
});
