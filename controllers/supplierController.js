const Supplier = require('../models/Supplier');

exports.index = async (req, res) => {
    const suppliers = await Supplier.find();
    res.render('suppliers/index', { suppliers });
};

exports.create = (req, res) => {
    res.render('suppliers/create');
};

exports.store = async (req, res) => {
    await Supplier.create(req.body);
    res.redirect('/suppliers');
};

exports.delete = async (req, res) => {
    await Supplier.findByIdAndDelete(req.params.id);
    res.redirect('/suppliers');
};
// Form sửa
exports.edit = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    res.render('suppliers/edit', { supplier });
  } catch (err) {
    res.status(500).send("❌ Lỗi khi load form edit supplier");
  }
};

// Cập nhật
exports.update = async (req, res) => {
  try {
    await Supplier.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
      address: req.body.address,
      phone: req.body.phone
    });
    res.redirect('/');
  } catch (err) {
    res.status(500).send("❌ Lỗi khi update supplier");
  }
};

////
// API: Lấy danh sách suppliers
exports.apiList = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.json(suppliers);
  } catch (err) {
    res.status(500).json({ error: "Không thể lấy suppliers" });
  }
};

// API: Thêm supplier
exports.apiCreate = async (req, res) => {
  try {
    const supplier = await Supplier.create(req.body);
    res.json({ message: "Thêm supplier thành công", supplier });
  } catch (err) {
    res.status(500).json({ error: "Không thể thêm supplier" });
  }
};

// API: Cập nhật supplier
exports.apiUpdate = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "Cập nhật thành công", supplier });
  } catch (err) {
    res.status(500).json({ error: "Không thể update supplier" });
  }
};

// API: Xóa supplier
exports.apiDelete = async (req, res) => {
  try {
    await Supplier.findByIdAndDelete(req.params.id);
    res.json({ message: "Xóa supplier thành công" });
  } catch (err) {
    res.status(500).json({ error: "Không thể delete supplier" });
  }
};