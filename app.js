const express = require('express');
const app = express();
const path = require('node:path');
const assetsPath = path.join(__dirname, 'public');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

const links = [
    { href: '/', text: 'Home' },
    { href: 'about', text: 'About' },
]

const users = ['Rose', 'Cake', 'Biff'];

app.use(express.static(assetsPath));

app.use((req, res, next) => {
    res.locals.year = new Date().getFullYear();
    next();
})

app.get('/', (req, res) => {
    res.render('index', { links: links, users: users });
})

app.get('/about', (req, res) => {
    res.render('about', { links });
})

app.listen(3000, () => {
    console.log('server is running on localhost');
})