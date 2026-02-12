import express from "express";
import logRoutes from "./ingestion/log.routes";
import { connectRabbitMQ } from "./utils/rabbitmq";
import searchRoutes from "./search/search.routes";

const app = express();
app.use(express.json());

app.use("/api", logRoutes);
app.use("/api/logs", searchRoutes);

connectRabbitMQ().then(() => {
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
});
