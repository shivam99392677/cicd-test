import express from "express";
import sum from "./sum.js";
import { parse } from "uuid";

const app = express();
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`server is listening on ${PORT}`);
});

app.get("/home", async (req, res) => {
    res.json({
        msg: "I am root",
    })
})

app.get("/getSum/:a/:b", async (req, res) => {
    const { a, b } = req.params;

    res.json({
        Total: sum(parseInt(a), parseInt(b)),
    })
});