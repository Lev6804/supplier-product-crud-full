const Supplier = require('../models/Supplier');
const Product = require('../models/Product');

exports.index = async (req, res) => {
  try {
    // Lấy dữ liệu suppliers + products
    const suppliers = await Supplier.find();
    const products = await Product.find().populate('supplierId');

    // Render home.ejs với biến user, suppliers, products
    res.render('home', {
      user: req.session.user,
      suppliers,
      products
    });
  } catch (err) {
    console.error("❌ Lỗi:", err);
    res.status(500).send("Không thể load dữ liệu");
  }
};
