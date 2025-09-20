require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const bodyParser = require('body-parser');
const supplierRoutes = require('./routes/supplierRoutes');
const authRoutes = require('./routes/auth');
const homeRoutes = require('./routes/homeRoutes');
const productRoutes = require('./routes/productRoutes');



const app = express();

// ------------------- View engine -------------------
app.set('view engine', 'ejs');

// ------------------- Middleware -------------------
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use(session({
  secret: process.env.SESSION_SECRET || 'secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 }
}));

// ------------------- MongoDB -------------------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// ------------------- Routes -------------------
app.use('/auth', authRoutes);
app.use('/', homeRoutes);
app.use('/suppliers', supplierRoutes);
app.use('/products', productRoutes);



// ------------------- Start server -------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
