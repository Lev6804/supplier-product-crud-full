const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.send('Vui lòng nhập đầy đủ thông tin');

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword });
    await user.save();
    res.redirect('/auth/login');
  } catch (err) {
    console.error(err);
    res.send('Tài khoản đã tồn tại hoặc lỗi');
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.send('Vui lòng nhập đầy đủ thông tin');

  try {
    const user = await User.findOne({ username });
    if (!user) return res.send('Tài khoản không tồn tại');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.send('Sai mật khẩu');

    req.session.user = { id: user._id, username: user.username };
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.send('Lỗi khi đăng nhập');
  }
};

exports.logout = (req, res) => {
  req.session.destroy(err => {
    if (err) return res.send('Lỗi logout');
    res.clearCookie('connect.sid');
    res.redirect('/auth/login');
  });
};

// Quên mật khẩu
exports.forgotPassword = async (req, res) => {
  const { username, newPassword } = req.body;
  if (!username || !newPassword) return res.send('Vui lòng nhập đầy đủ thông tin');

  try {
    const user = await User.findOne({ username });
    if (!user) return res.send('Tài khoản không tồn tại');

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.send('Cập nhật mật khẩu thành công. <a href="/auth/login">Đăng nhập</a>');
  } catch (err) {
    console.error(err);
    res.send('Lỗi khi cập nhật mật khẩu');
  }
};