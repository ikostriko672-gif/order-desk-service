const express = require('express');
const config = require('./config');

const app = express();
app.use(express.json());
app.use(require('./routes/orders'));
app.use(require('./routes/holds'));
app.use(require('./routes/express'));
app.use(require('./routes/pickups'));

app.listen(config.port);
