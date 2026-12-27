
// Select database
//use studentDB

// Create students collection
db.createCollection("students")

// Insert student document
db.students.insertOne({
    rollNo: "ELCE001",
    name: "Aarav Sharma",
    age: 20,
    branch: "ELCE"
})

// Display all students
db.students.find()

// Display collections
//show collections