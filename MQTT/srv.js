import { createServer } from "node:net";
import { Aedes } from "aedes";

const port = 1883;

const aedes = await Aedes.createBroker();
const server = createServer(aedes.handle);

server.listen(port, function () {
  console.log("El broker esta escuchando en el puerto:", port);
});

aedes.on("publish", function (packet, client) {
  if (client) {
    console.log("\nMensaje de cliente =>", client.id);
  }
});

aedes.on("subscribe", function (subscriptions, client) {
  if (client) {
    console.log("\nSuscripcion del cliente =>", subscriptions, client.id);
  }
});

aedes.on("client", function (client) {
  console.log("\nNuevo cliente client =>", client.id);
});
