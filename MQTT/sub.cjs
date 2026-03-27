const mqtt = require("mqtt");
const readline = require("readline");
const colors = require("@colors/colors");

const client = mqtt.connect("mqtt://localhost:1883");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

client.on("connect", () => {
  rl.question(
    "Ingrese el topico que desea escuchar: ".italic.cyan,
    (topico) => {
      const topic = topico;
      if (!topic) {
        console.log("\nNo se elgío ningun topico, cerrando cliente.".bold.red);
        rl.close();
        client.end();
        return;
      } else {
        console.log(`\nCliente escuchando topico: ${topico.cyan}.`);
      }

      client.subscribe(topic, { qos: 1 }, (err) => {
        if (err) {
          console.error("Error en subscribe:".bold.red, err);
        } else {
          console.log(`\nSuscrito a ${topic.cyan}.`);
        }
      });
      rl.close();
    },
  );
});

client.on("message", (topic, mensaje) => {
  console.log(`\nMensaje recibido de ${topic.cyan}: ${mensaje.toString()}`);
  client.end();
});
