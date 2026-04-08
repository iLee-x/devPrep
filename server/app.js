const express = require('express');
const cors = require('cors');

const categoriesRouter = require('./routes/categories');
const questionsRouter = require('./routes/questions');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/categories', categoriesRouter);
app.use('/api/questions', questionsRouter);
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

module.exports = app;
