const Product = require("../models/Product");
const asyncWrapper = require("../utils/asyncwrap");

const getAllProducts = asyncWrapper(async (req, res) => {
  const { search } = req.query;

  let query = {};

  if (search) {
    query.name = {
      $regex: search,
      $options: "i",
    };
  }

  const products = await Product.find(query).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: products.length,
    products,
  });
});

const getProductById = asyncWrapper(async (req, res) => {
  const { id } = req.params;

  const product = await Product.findById(id);

  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    product,
  });
});

const createProduct = asyncWrapper(async (req, res) => {
  const { name, category, price, description } = req.body;

  const product = await Product.create({
    name,
    category,
    price,
    description,
  });

  res.status(201).json({
    success: true,
    message: "Product created successfully",
    product,
  });
});

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
};

