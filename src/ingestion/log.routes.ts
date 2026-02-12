import { Router } from "express";
import { publishLog } from "../utils/rabbitmq";

const router = Router();

router.post("/logs", async (req, res) => {
  const { service, level, message } = req.body;

  await publishLog({
    service,
    level,
    message,
    timestamp: Date.now()
  });

  res.json({ message: "Log accepted" });
});

export default router;
