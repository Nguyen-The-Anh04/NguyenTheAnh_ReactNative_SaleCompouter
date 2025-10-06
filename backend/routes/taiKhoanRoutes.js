const express = require('express');
const router = express.Router();
const controller = require('../controllers/taiKhoanController');

router.get('/login', controller.login);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.register); // đăng ký
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
