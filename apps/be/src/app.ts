import express, { Request, Response } from "express";
import { Pool } from "pg";
import cors from "cors";


const app = express();
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "db_demo",
  password: "postgres",
  port: 5432,
});

app.use(cors());

app.use(cors({
  origin: "http://localhost:3000"
}));

app.get("/api/folders", async (_req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM folders WHERE parent_id IS NULL");
  res.json(result.rows);
});

app.get("/api/folders/:id/children", async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await pool.query("SELECT * FROM folders WHERE parent_id = $1", [id]);
  res.json(result.rows);
});

app.listen(4000, () => {
  console.log("Backend running at http://localhost:4000");
});
