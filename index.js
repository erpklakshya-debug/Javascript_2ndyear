const express = require('express');
const fs = require('fs');

const app = express();

app.get('/', (req, res) => {
    fs.readFile('home.html', (err, data) => {
        if (err) {
            res.end("Error loading Home Page");
        } else {
            res.end(data);
        }
    });
});

app.get('/about', (req, res) => {
    fs.readFile('about.html', (err, data) => {
        if (err) {
            res.end("Error loading About Page");
        } else {
            res.end(data);
        }
    });
});

app.get('/contact', (req, res) => {
    fs.readFile('contact.html', (err, data) => {
        if (err) {
            res.end("Error loading Contact Page");
        } else {
            res.end(data);
        }
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});