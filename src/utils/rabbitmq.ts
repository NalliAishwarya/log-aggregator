import amqp from "amqplib";

const QUEUE_NAME = "logs";

let channel: amqp.Channel;

export async function connectRabbitMQ() {
  const connection = await amqp.connect("amqp://127.0.0.1:5672");
  channel = await connection.createChannel();
  await channel.assertQueue(QUEUE_NAME);
}

export async function publishLog(log: any) {
  channel.sendToQueue(
    QUEUE_NAME,
    Buffer.from(JSON.stringify(log))
  );
}
