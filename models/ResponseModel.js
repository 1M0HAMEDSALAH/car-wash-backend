// models/ResponseModel.js

class ResponseModel {
  constructor() {
    this.success = false;
    this.message = '';
    this.data = null;
    this.errors = null;
    this.statusCode = 200;
  }

  setSuccess(message, data, statusCode = 200) {
    this.statusCode = statusCode;
    this.success = "success";
    this.message = message;
    this.data = data;
    return this; // ← التغيير هنا: نرجع this بدلاً من toJson()
  }

  setError(message, errors = null, statusCode = 500) {
    this.statusCode = statusCode;
    this.success = "Error";
    this.message = message;
    this.errors = errors;
    return this; // ← التغيير هنا: نرجع this بدلاً من toJson()
  }
  /**
   * تحويل النموذج إلى كائن JSON
   * @returns {object} - كائن الاستجابة
   */
  toJson() {
    return {
      success: this.success,
      message: this.message,
      data: this.data,
      errors: this.errors,
      statusCode: this.statusCode
    };
  }

  /**
   * إرسال الاستجابة
   * @param {object} res - كائن الاستجابة من Express
   */
  send(res) {
    const response = this.toJson();
    return res.status(response.statusCode).json(response);
  }
}

module.exports = ResponseModel;
