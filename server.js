import express from "express";
import mainRoutes from "./routes/main.js";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.set("view engine", "ejs");

app.use("/", mainRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}.`);
});