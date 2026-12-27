
// Select studentDB database
db = db.getSiblingDB("studentDB");

// Insert five student records
db.students.insertMany([
    {
        rollNo: "CSE101",
        name: "Aarav Sharma",
        age: 20,
        branch: "CSE"
    },
    {
        rollNo: "CSE102",
        name: "Diya",
        age: 21,
        branch: "CSE"
    },
    {
        rollNo: "CSE103",
        name: "Kabir",
        age: 22,
        branch: "IT"
    },
    {
        rollNo: "CSE104",
        name: "Meera",
        age: 19,
        branch: "ELCE"
    },
    {
        rollNo: "CSE105",
        name: "Rohan",
        age: 23,
        branch: "IT"
    }
]);

// Display all students
print("All Student Records:");
printjson(db.students.find().toArray());

// Find students older than 20
print("Students older than 20:");
printjson(
    db.students.find({ age: { $gt: 20 } }).toArray()
);

// Update age using $set
db.students.updateOne(
    { rollNo: "CSE102" },
    { $set: { age: 24 } }
);

// Verify updated student
print("Updated Student:");
printjson(db.students.findOne({ rollNo: "CSE102" }));

// Delete one student
db.students.deleteOne({ rollNo: "CSE104" });

// Display remaining students
print("Remaining Students:");
printjson(db.students.find().toArray());