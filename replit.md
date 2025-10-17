# Express.js Project

## Overview
Basic Express.js web server running on Node.js.

## Setup
- **Framework**: Express.js
- **Port**: 5000
- **Entry Point**: index.js

## Current Features
- Basic Express server setup
- CORS enabled (allows cross-origin requests)
- Root endpoint (/) with welcome message
- YouTube search API endpoint (/search?q=query)
- Returns top 10 video results with metadata (title, URL, thumbnail, duration, views, author)
- Server listens on 0.0.0.0:5000

## API Endpoints
### GET /
Returns welcome message with usage instructions

### GET /search?q=<query>
Search YouTube videos
- **Parameter**: `q` - search query
- **Returns**: JSON with search results including:
  - title
  - videoId
  - url
  - thumbnail
  - duration
  - views
  - author
  - description

## Recent Changes
- *October 13, 2025*: Added CORS middleware for cross-origin requests
- *October 13, 2025*: Added YouTube search functionality using yt-search package
- *October 13, 2025*: Initial Express.js server setup with basic "Hello" endpoint

## Project Structure
```
index.js          - Main server file with Express setup
package.json      - Node.js dependencies
```
