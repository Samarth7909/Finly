// //plain(simple) http server without express

//  const http = require('http');
//  const server = http.createServer((req, resp) => {
//     console.log('Request received');
//     const {url} = req;
//     console.log(`URL: ${url}`);
//     if(url ==='/'){resp.end('Home page requested');}
//     else if(url ==='/about'){resp.end('About page requested');}
//     else if(url ==='/contact'){resp.end('Contact page requested');}
//     else{resp.writeHead(404, {'Content-Type': 'text/plain'});// Set the status code to 404 and content type to plain text

//     resp.end('not found');  }
// });

// server.listen(3000, () => {
//     console.log('Server is listening on port 3000');
// });



const express = require('express');
const morgan = require('morgan');
const session = require('express-session');


require('dotenv').config();
require('./lib/dbConnect');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(express.static('public'));
app.use(session({
    secret: process.env.AUTH_SECRET,
    saveUninitialized: true, //optimize the session storage.
    resave: false
}));
app.use(require('connect-flash')()); //storing error message in flash

app.set('views', './views');
app.set('view engine', 'ejs');

const userRouter = require('./routes/user.route.js');
const dashboardRouter = require('./routes/dashboard.route.js');
app.use('/user', userRouter);
app.use('/dashboard', dashboardRouter);

app.get('/', (req, res) => { res.redirect('/user/signup'); });
app.use((req, res) => { res.status(404).render('index', { message: 'not found' }); });

app.listen(3000, () => { console.log('Server is listening on port 3000'); });