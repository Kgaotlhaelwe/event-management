const events = require('../models/events');
// PA0701: each view uses the shared layout automatically
exports.home = (req,res) => res.render('home',{title:'Home',page:'home'});
exports.events = (req,res) => res.render('events',{title:'Events',page:'events',events});
exports.about = (req,res) => res.render('about',{title:'About',page:'about'});
