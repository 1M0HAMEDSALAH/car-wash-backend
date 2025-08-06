const { Car } = require('../models');
const ResponseModel = require('../models/ResponseModel');
const { validationResult } = require('express-validator');

exports.addCar = async (req, res) => {
  const response = new ResponseModel();

  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return response.setError('بيانات غير صالحة', errors.array(), 400).send(res);
    }

    const { model, plate_number, color } = req.body;

    // Check if car with same plate number already exists for this user
    const existingCar = await Car.findOne({
      where: {
        user_id: req.user.id,
        plate_number
      }
    });

    if (existingCar) {
      return response.setError('هذه السيارة مسجلة بالفعل', null, 409).send(res);
    }

    const car = await Car.create({
      user_id: req.user.id,
      model,
      plate_number,
      color
    });

    response.setSuccess('تم إضافة السيارة بنجاح', car).send(res);
  } catch (err) {
    console.error('Error adding car:', err);
    response.setError('حدث خطأ أثناء إضافة السيارة', err.message, 500).send(res);
  }
};

exports.getMyCars = async (req, res) => {
  const response = new ResponseModel();

  try {
    const cars = await Car.findAll({
      where: { user_id: req.user.id },
      // attributes: ['id', 'model', 'plate_number', 'color', 'createdAt']
    });

    if (cars.length === 0) {
      return response.setSuccess('لا توجد سيارات مسجلة', []).send(res);
    }

    response.setSuccess('تم جلب السيارات بنجاح', cars).send(res);
  } catch (err) {
    console.error('Error fetching cars:', err);
    response.setError('حدث خطأ أثناء جلب السيارات', err.message, 500).send(res);
  }
};

exports.deleteCar = async (req, res) => {
  const response = new ResponseModel();

  try {
    // Validate car ID
    if (!req.params.id || isNaN(req.params.id)) {
      return response.setError('معرف السيارة غير صالح', null, 400).send(res);
    }

    const car = await Car.findOne({
      where: {
        id: req.params.id,
        user_id: req.user.id
      }
    });

    if (!car) {
      return response.setError('السيارة غير موجودة أو لا تملك صلاحية الحذف', null, 404).send(res);
    }

    await car.destroy();
    response.setSuccess('تم حذف السيارة بنجاح', null).send(res);
  } catch (err) {
    console.error('Error deleting car:', err);
    response.setError('حدث خطأ أثناء حذف السيارة', err.message, 500).send(res);
  }
};
