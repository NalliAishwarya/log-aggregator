import amqp from "amqplib";
import { Client } from "@elastic/elasticsearch";

const QUEUE_NAME = "logs";
const DLQ = "logs_dlq";

const BATCH_SIZE = 50;
const FLUSH_INTERVAL = 2000; // 2 seconds

const batch: any[] = [];

const client = new Client({
  node: "http://localhost:9200"
});

async function flushBatch(channel: amqp.Channel) {
  if (batch.length === 0) return; // <-- this already prevents it

  const currentBatchSize = batch.length;

  try {
    const operations = batch.flatMap((doc) => [
      { index: { _index: "logs" } },
      doc
    ]);

    await client.bulk({ operations });

    console.log(`Bulk indexed ${currentBatchSize} logs`);

    batch.length = 0;
  } catch (err) {
    console.error("Bulk indexing failed. Sending batch to DLQ");

    for (const log of batch) {
      channel.sendToQueue(DLQ, Buffer.from(JSON.stringify(log)));
    }

    batch.length = 0;
  }
}


async function startConsumer() {
  const connection = await amqp.connect(
    "amqp://guest:guest@127.0.0.1:5672"
  );

  const channel = await connection.createChannel();

  await channel.assertQueue(QUEUE_NAME);
  await channel.assertQueue(DLQ);

  console.log("Log processor started");

  // Periodic flush
  setInterval(() => {
    flushBatch(channel);
  }, FLUSH_INTERVAL);

  channel.consume(QUEUE_NAME, async (msg) => {
    if (!msg) return;

    const log = JSON.parse(msg.content.toString());

    batch.push(log);

    channel.ack(msg);

    if (batch.length >= BATCH_SIZE) {
      await flushBatch(channel);
    }
  });
}

startConsumer();
