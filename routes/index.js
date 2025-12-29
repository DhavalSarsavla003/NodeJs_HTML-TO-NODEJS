const express = require('express');
const controller = require('../controllers/controller');
const router = express.Router();
router.get('/',controller.defaultRoute);
router.get('/shop',controller.shop);
router.get('/about',controller.about);
router.get('/about-detail',controller.about_detail);
router.get('/blog',controller.blog);
router.get('/blog-detail',controller.blog_detail);
router.get('/cart',controller.cart);
router.get('/contact',controller.contact);
router.get('/element',controller.element);
router.get('/login',controller.login);
router.post('/viewData',controller.viewData);

module.exports = router;
