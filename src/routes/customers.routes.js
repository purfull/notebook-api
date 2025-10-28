const express = require('express');
const CustomerController = require('../controllers/customers.controller')
const cartController = require('../controllers/cart.controller')

// const upload = require('../utils/multer')

const authenticateToken = require('../middlewares/authenticateJWT')

const router = express.Router();


router.get('/get-all-customer', authenticateToken.authenticateToken, CustomerController.getAllCustomers)
router.get('/get-customer/:id', authenticateToken.authenticateToken, CustomerController.getCustomersById)
router.post('/create-customer', CustomerController.createCustomers);
router.post('/login', CustomerController.customerLogin);
router.post('/reset-password', CustomerController.resetPassword);
router.put('/update-customer', authenticateToken.authenticateToken, CustomerController.updateCustomers);
router.delete('/delete-customer/:id', authenticateToken.authenticateToken, CustomerController.deleteCustomers);


// cart
router.get('/cart/get-all-cart-items', authenticateToken.authenticateToken, cartController.getAllCartItems);
router.get('/cart/get-cart/:id', authenticateToken.authenticateToken, cartController.getCartItemByCartId);
router.post('/cart/add-cart-item', authenticateToken.authenticateToken, cartController.createCartItem);
router.post('/cart/clear-cart/:id', authenticateToken.authenticateToken, cartController.clearCartItem);
router.put('/cart/update-cart-item/:id', authenticateToken.authenticateToken, cartController.updateCartItem);
router.delete('/cart/delete-cart-item/:id', authenticateToken.authenticateToken, cartController.deleteCartItem);

module.exports = router;