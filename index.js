const express = require('express');
const yts = require('yt-search');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

// API endpoint to search YouTube
app.get('/search', async (req, res) => {
    const query = req.query.q; 
    if (!query) return res.status(400).json({ error: 'No search query provided' });

    try {
        const result = await yts(query);
        const videos = result.videos.slice(0, 10).map(video => ({
            title: video.title,
            url: video.url,
            duration: video.timestamp,
            thumbnail: video.thumbnail
        }));
        res.json(videos);
    } catch (err) {
        res.status(500).json({ error: 'Error fetching videos' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});