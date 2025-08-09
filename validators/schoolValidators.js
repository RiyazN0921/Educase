const { body } = require('express-validator');

exports.validateAddSchool = [
  body('name').notEmpty().withMessage('Name is required'),
  body('address').notEmpty(),
  body('latitude').isFloat({ min: -90, max: 90 }),
  body('longitude').isFloat({ min: -180, max: 180 })
];
