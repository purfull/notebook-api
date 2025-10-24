const Customers = require("../models/customers.model");
const bcrypt = require("bcryptjs");
const path = require("path");
const fs = require("fs");
const { Op, literal } = require("sequelize");
const { generateAccessToken, generateRefreshToken } = require("../services/jwt.service");

const getAllCustomers = async (req, res) => {
  try {
    const { name, state, type, status, email, allCustomers } = req.query;

    const whereClause = {};
    const andConditions = [];

    if (allCustomers) {
      const result = await Customers.findAndCountAll({
        attributes: ["id", "name"],
      });
      return res.json(result);
    }
    if (name) {
      whereClause.name = {
        [Op.like]: `%${name}%`,
      };
    }

    if (email) {
      whereClause.email = {
        [Op.like]: `%${email}%`,
      };
    }

    if (status) whereClause.status = status;
    if (type) whereClause.type = type;
    if (state) whereClause.state = state;

    if (andConditions.length > 0) {
      whereClause[Op.and] = andConditions;
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await Customers.findAndCountAll({
      where: whereClause,
      order: [["createdAt", "DESC"]],
      limit,
      offset,
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching customers:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve customers",
    });
  }
};

const getCustomersById = async (req, res) => {
  const { id } = req.params;

  try {
    const t = await Customers.findOne({ where: { id } });

    if (!t) {
      return res
        .status(404)
        .json({ success: false, message: "Customers not found" });
    }

    res.json({ success: true, data: { ...t.toJSON() } });
  } catch (error) {
    console.log("error", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve Customers by id",
    });
  }
};

const createCustomers = async (req, res) => {
  const {
    userName,
    name,
    email,
    phone,
    password,
    address,
    city,
    state,
    country,
    postalCode,
    isB2B,
    businessName,
    role
  } = req.body;

  try {
    if (!password || password == "") {
      return res
        .status(401)
        .json({ success: false, message: "missing password" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    

    const newCustomers = await Customers.create({
      userName,
      name,
      email,
      phone,
      password: hashedPassword,
      address,
      city,
      state,
      country,
      postalCode,
    isB2B,
    businessName,
    role
    });


    const updatedCustomers = { ...newCustomers.toJSON() };

    const payload = {
      id: newCustomers.id,
      name: newCustomers.name,
      email: newCustomers.email,
      phone: newCustomers.phone,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    const isMobile = req.headers["platform"] === "mobile";
    if (!isMobile) {
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: false,
        sameSite: "Strict",
        maxAge: process.env.COOKIE_MAX_AGE,
      });
    }

    res.json({
      success: true,
      accessToken,
      refreshToken: isMobile ? refreshToken : undefined,
      message: "customer created successfully",
      data: updatedCustomers,
    });
  } catch (error) {
    console.error("Error creating customer:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to create customer" });
  }
};


const updateCustomers = async (req, res) => {
  let {
    id,
    name,
    email,
    phone,
    address,
    city,
    state,
    country,
    status,
    postalCode,
    isB2B,
    businessName,
    role
  } = req.body;

  try {
    const existing = await Customers.findByPk(id);

    if (!existing) {
      return res.status(404).json({ message: "Customer not found" });
    }

    await Customers.update(
      {
        name,
        email,
        phone,
        address,
        city,
        state,
        country,
        status,
        postalCode,
    isB2B,
    businessName,
    role
      },
      { where: { id } }
    );

    res.json({ success: true, message: "Customer updated successfully" });
  } catch (error) {
    console.error("Error updating customer:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to update customer" });
  }
};

const deleteCustomers = async (req, res) => {
  const { id } = req.params;

  try {
    const CustomersData = await Customers.findOne({ where: { id } });

    if (!CustomersData) {
      return res
        .status(404)
        .json({ success: false, message: "Customers not found" });
    }

    await Customers.destroy({ where: { id } });

    res.json({
      success: true,
      message: "Customers deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting Customers:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete Customers",
    });
  }
};

module.exports = {
  getAllCustomers,
  getCustomersById,
  createCustomers,
  updateCustomers,
  deleteCustomers,
};
