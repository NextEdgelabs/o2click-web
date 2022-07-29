const express = require('express');
const http = require('http');
const path = require('path');

const app = express();

const port = process.env.PORT || 7201;


app.use(express.static(path.join(__dirname, '/dist/o2-click-web'), {
    extensions: ['html', 'htm'],
}));

app.use((req, res, next) => {
    res.sendFile(path.join(__dirname, '/dist/o2-click-web', "index.html"));
});



const server = http.createServer(app);

server.listen(port, () => console.log('Running...'));