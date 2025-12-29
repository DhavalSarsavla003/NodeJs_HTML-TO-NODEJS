const express = require('express');
const ejs = require('ejs');
const router = require('./routes/index');
const server = express();
server.use(express.urlencoded({extended:true}));
server.set('view engine','ejs');
server.use(express.static('assets'));
server.use('/',router);
server.listen(3000,()=>console.log("Server Is on htttp://localhost:3000"));