const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const ResponseModel = require('../models/ResponseModel');

exports.register = async (req, res) => {
  const response = new ResponseModel();

  try {
    const { name, email, password, role } = req.body;

    // Check if user exists
    const exist = await User.findOne({ where: { email } });
    if (exist) {
      return response.setError('البريد مسجل بالفعل', null, 400).send(res);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'customer'
    });

    response.setSuccess('تم إنشاء الحساب بنجاح', newUser).send(res);
  } catch (err) {
    response.setError('خطأ في التسجيل', err.message, 500).send(res);
  }
};

exports.login = async (req, res) => {
  const response = new ResponseModel();

  try {
    const { email, password } = req.body;

    if(!email) return response.setError('البريد مطلوب', null, 400).send(res);
    if(!password) return response.setError('كلمه المرور مطلوبه', null, 400).send(res);

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) return response.setError('البريد غير موجود', null, 404).send(res);

    // Compare password
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return response.setError('كلمة المرور غير صحيحة', null, 400).send(res);

    // Create token
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    // Convert role to number
    let roleNumber = 1;
    if (user.role === 'worker') roleNumber = 2;
    else if (user.role === 'admin') roleNumber = 3;

    const responseData = {
      token,
      role: roleNumber,
      user
    };

    response.setSuccess('تم تسجيل الدخول', responseData).send(res);
  } catch (err) {
    response.setError('خطأ في الدخول', err.message, 500).send(res);
  }
};
