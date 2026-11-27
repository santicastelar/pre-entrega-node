import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import productsRoutes from "./routes/products.routes.js";
import authRoutes from "./routes/auth.routes.js";
import { notFound } from "./middlewares/notFound.middleware.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());

// Ruta principal
app.get("/", (req, res) => {
  res.status(200).json({
    message: "API funcionando correctamente"
  });
});

// Rutas
app.use("/api/products", productsRoutes);
app.use("/auth", authRoutes);

// Rutas desconocidas - siempre al final
app.use(notFound);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});