const Customer = require('../models/customers.model');
const Cart = require('../models/cart.model');
const CartItem = require('../models/cartItems.model');
// const Address = require('./address/model');
const Product = require('../models/product.model');
const Category = require('../models/productCategory.model');
const SubCategory = require('../models/productSubCategory.model');
const Review = require('../models/productReview.model');

Product.hasMany(Review, { foreignKey: 'productId', onDelete: 'CASCADE' });
Review.belongsTo(Product, { foreignKey: 'productId' });

Customer.hasMany(Review, { foreignKey: 'customerId' });
Review.belongsTo(Customer, { foreignKey: 'customerId' });


Category.hasMany(SubCategory, {
  foreignKey: 'categoryId',
  onDelete: 'CASCADE'
});
SubCategory.belongsTo(Category, {
  foreignKey: 'categoryId'
});

SubCategory.hasMany(Product, {
  foreignKey: 'subCategoryId',
  onDelete: 'CASCADE'
});
Product.belongsTo(SubCategory, {
  foreignKey: 'subCategoryId'
});

Customer.hasOne(Cart, { foreignKey: 'customerId' });
Cart.belongsTo(Customer, { foreignKey: 'customerId' });

// Customer.hasMany(Address, { foreignKey: 'customerId' });
// Address.belongsTo(Customer, { foreignKey: 'customerId' });

Cart.hasMany(CartItem, { foreignKey: 'cartId' });
CartItem.belongsTo(Cart, { foreignKey: 'cartId' });

Product.hasMany(CartItem, { foreignKey: 'productId' });
CartItem.belongsTo(Product, { foreignKey: 'productId' });
