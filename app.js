const express = require('express');
const layouts = require('express-ejs-layouts');
const path = require('path');
const app = express();
// PA0701: shared master layout
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(layouts);
app.set('layout', 'layout');
app.use(express.static(path.join(__dirname, 'public')));
// PA0705: locally installed libraries
app.use('/vendor/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));
app.use('/vendor/icons', express.static(path.join(__dirname, 'node_modules/bootstrap-icons/font')));
app.use('/', require('./routes/eventRoutes'));
app.listen(process.env.PORT || 3000, () => console.log('Event website running on port ' + (process.env.PORT || 3000)));
