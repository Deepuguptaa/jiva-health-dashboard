import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message:
      "Backend API Running 🚀",
  });
});

app.get("/users", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Rahul Sharma",
    },

    {
      id: 2,
      name: "Priya Singh",
    },
  ]);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});
app.put("/users/:id", (req, res) => {

  res.json({
    message:
      `User ${req.params.id} updated`,
  });

});

app.delete("/users/:id", (req, res) => {

  res.json({
    message:
      `User ${req.params.id} deleted`,
  });

});