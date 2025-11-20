import express from "express";
import helloRoutes from "./routes/hello";

const app = express();

app.use(express.json());

// mount routes under /api
app.use("/api", helloRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
