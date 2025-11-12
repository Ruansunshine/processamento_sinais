import express from "express";
const app = express();
app.use(express.json())
const PORT = 3000;
app.get("/server", (_req, res) => {
  res.send("Backend rodando com Express!");
});
 const server = app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });