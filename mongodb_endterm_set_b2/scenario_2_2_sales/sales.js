// Scenario 2.2 – Sales Report
// Database: sales | Collection: orders

use sales;

// Start clean so the script can be rerun without duplicate records.
db.orders.drop();

// 1. Insert six orders.
db.orders.insertMany([
  {
    orderId: 1,
    customer: "Arun",
    category: "Electronics",
    product: "Laptop",
    qty: 1,
    price: 55000
  },
  {
    orderId: 2,
    customer: "Divya",
    category: "Electronics",
    product: "Mouse",
    qty: 2,
    price: 500
  },
  {
    orderId: 3,
    customer: "Arun",
    category: "Stationery",
    product: "Notebook",
    qty: 10,
    price: 40
  },
  {
    orderId: 4,
    customer: "Meena",
    category: "Stationery",
    product: "Pen",
    qty: 20,
    price: 10
  },
  {
    orderId: 5,
    customer: "Divya",
    category: "Electronics",
    product: "Headphones",
    qty: 1,
    price: 1500
  },
  {
    orderId: 6,
    customer: "Karthik",
    category: "Furniture",
    product: "Chair",
    qty: 2,
    price: 3500
  }
]);

// 2. List only Electronics orders using $match and $project.
db.orders.aggregate([
  { $match: { category: "Electronics" } },
  { $project: { _id: 0, orderId: 1, product: 1 } }
]);

// 3. Calculate line total (quantity × unit price) for every order.
db.orders.aggregate([
  {
    $project: {
      _id: 0,
      orderId: 1,
      customer: 1,
      lineTotal: { $multiply: ["$qty", "$price"] }
    }
  }
]);

// 4. Calculate total quantity sold in each category.
db.orders.aggregate([
  {
    $group: {
      _id: "$category",
      totalQty: { $sum: "$qty" }
    }
  }
]);

// 5. Calculate revenue and average unit price per category,
//    sorted by highest revenue first.
db.orders.aggregate([
  {
    $group: {
      _id: "$category",
      revenue: {
        $sum: { $multiply: ["$qty", "$price"] }
      },
      avgPrice: { $avg: "$price" }
    }
  },
  { $sort: { revenue: -1 } }
]);

// 6. Find the top two customers by total spend.
db.orders.aggregate([
  {
    $group: {
      _id: "$customer",
      spent: {
        $sum: { $multiply: ["$qty", "$price"] }
      }
    }
  },
  { $sort: { spent: -1 } },
  { $limit: 2 }
]);
