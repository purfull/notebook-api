const express = require('express');
const productController = require('../controllers/product.controller')
const reviewController = require('../controllers/productReview.controller')
const authenticateToken = require('../middlewares/authenticateJWT')

const upload = require('../config/multer.config')

const router = express.Router();


router.get('/get-all-product', authenticateToken.authenticateToken, productController.getAllProduct)
router.get('/get-product/:id', authenticateToken.authenticateToken, productController.getProductById)

router.get('/get-all-catagory-subcatagory', authenticateToken.authenticateToken, productController.getAllCategoriesWithSubcategories)
router.get('/get-all-catagory', authenticateToken.authenticateToken, productController.getProductCatagory)
router.get('/get-all-sub-catagory/:id', authenticateToken.authenticateToken, productController.getProductSubCatagory)

router.post('/create-product', authenticateToken.authenticateToken, upload.fields([
    { name: "thumbnailImage", maxCount: 1 },
    { name: "galleryImage", maxCount: 10 }, 
  ]), productController.createProduct);
router.put('/update-product', authenticateToken.authenticateToken, upload.fields([
    { name: "thumbnailImage", maxCount: 1 },
    { name: "galleryImage", maxCount: 10 }, 
  ]),  productController.updateProduct);
router.delete('/delete-product/:id', authenticateToken.authenticateToken, productController.deleteProduct);



router.get("/get-all-review", authenticateToken.authenticateToken, reviewController.getAllReviews);
router.get("/get-review/:id", authenticateToken.authenticateToken, reviewController.getReviewById);
router.post("/create-review", authenticateToken.authenticateToken, reviewController.createReview);
router.put("/update-review", authenticateToken.authenticateToken, reviewController.updateReview);
router.delete("/delete-review/:id", authenticateToken.authenticateToken, reviewController.deleteReview);


module.exports = router;