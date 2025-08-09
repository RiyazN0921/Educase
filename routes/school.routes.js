const express = require('express');
const { addSchool, listSchools } = require('../controllers/school.controllers');
const { validateAddSchool } = require('../validators/schoolValidators');
const { validationResult } = require('express-validator');

const router = express.Router();

router.post('/addSchool', validateAddSchool, (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
}, addSchool);

router.get('/listSchools', listSchools);

module.exports = router;
