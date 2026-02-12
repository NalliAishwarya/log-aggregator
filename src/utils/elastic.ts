import { Client } from "@elastic/elasticsearch";

const client = new Client({
  node: "http://localhost:9200",
  sniffOnStart: false
});

export async function indexLog(log: any) {
  await client.index({
    index: "logs",
    document: log
  });
}

