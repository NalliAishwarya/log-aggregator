import { Request, Response } from "express";
import { Client } from "@elastic/elasticsearch";

const client = new Client({
  node: "http://localhost:9200"
});

export async function searchLogs(req: Request, res: Response) {
  try {
    const { service, level, keyword } = req.query;

    const must: any[] = [];

    if (service) {
      must.push({ match: { service } });
    }

    if (level) {
      must.push({ match: { level } });
    }

    if (keyword) {
      must.push({ match: { message: keyword } });
    }

    const result = await client.search({
      index: "logs",
      query: {
        bool: {
          must
        }
      }
    });

    const logs = result.hits.hits.map((hit: any) => hit._source);

    res.json(logs);

  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ error: "Search failed" });
  }
}
