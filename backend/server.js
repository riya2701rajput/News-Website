require("dotenv").config();

const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors({
    origin: [
        "http://127.0.0.1:3000",
         "http://localhost:3000",
        "http://127.0.0.1:3001",
        "http://localhost:3001",
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "https://news-website-zeta-blue.vercel.app"
    ]
}));
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("News App Backend is running!");
});

app.get("/api/news", async (req, res) => {
    try {
        const query = req.query.q || "India";
        const apiKey = process.env.NEWSDATA_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                message: "API key is missing in .env"
            });
        }

        const apiUrl = new URL("https://newsdata.io/api/1/latest");
        apiUrl.searchParams.set("apikey", apiKey);
        apiUrl.searchParams.set("q", query);
        apiUrl.searchParams.set("country", "in");
        apiUrl.searchParams.set("language", "en");

        const response = await fetch(apiUrl);
        const data = await response.json();

        if (!response.ok || data.status !== "success") {
            console.error("NewsData API error:", data);
            return res.status(502).json({
                message: "Faild to fetch news. Please check your API key."
            });
        }

        res.json(data);
    } catch (error) {
        console.error("Server error:", error);
        res.status(500).json({
            message: "An error occurred on the server. Please try again later."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});