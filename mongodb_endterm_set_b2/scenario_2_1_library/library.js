// Scenario 2.1 – Library Members
// Database: library | Collection: members

use library;

// Start clean so the script can be rerun without duplicate records.
db.members.drop();

// 1. Insert four members with embedded address documents and borrowed-book arrays.
db.members.insertMany([
  {
    name: "Ravi",
    address: { city: "Chennai", pin: "600001" },
    borrowed: ["Python Basics", "MongoDB Guide"],
    fee: 0
  },
  {
    name: "Kumar",
    address: { city: "Chennai", pin: "600028" },
    borrowed: [],
    fee: 0
  },
  {
    name: "Sita",
    address: { city: "Bengaluru", pin: "560001" },
    borrowed: ["MongoDB Guide"],
    fee: 50
  },
  {
    name: "Lakshmi",
    address: { city: "Hyderabad", pin: "500001" },
    borrowed: ["Python Basics"],
    fee: 120
  }
]);

// List databases and collections.
show dbs;
show collections;

// 2. Find members who live in Chennai using dot notation.
db.members.find(
  { "address.city": "Chennai" },
  { _id: 0, name: 1, address: 1 }
);

// 3. Find members who borrowed "MongoDB Guide".
db.members.find(
  { borrowed: "MongoDB Guide" },
  { _id: 0, name: 1, borrowed: 1 }
);

// 4. Find members who borrowed BOTH books using $all.
db.members.find(
  { borrowed: { $all: ["Python Basics", "MongoDB Guide"] } },
  { _id: 0, name: 1 }
);

// 5. Find members who have borrowed no books using $size.
db.members.find(
  { borrowed: { $size: 0 } },
  { _id: 0, name: 1 }
);

// 6. Change Sita's city to Chennai using dot notation and $set.
db.members.updateOne(
  { name: "Sita" },
  { $set: { "address.city": "Chennai" } }
);

// 7. Count members who owe a fee greater than zero, then drop collection.
db.members.countDocuments({ fee: { $gt: 0 } });
db.members.drop();
