import { Router } from "express";
import { searchLogs } from "./search.controller";

const router = Router();

router.get("/search", searchLogs);

export default router;
