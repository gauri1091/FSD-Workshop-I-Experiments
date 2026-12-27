
const http = require('http');

// Sample student records
let students = [
    { id: 1, name: 'Aarav', age: 20 }
];

// Function to send JSON response
function sendResponse(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json'
    });
    res.end(JSON.stringify(data));
}

// Create HTTP server
const server = http.createServer((req, res) => {

    const method = req.method;
    const url = req.url;

    // GET: Display all students
    if (method === 'GET' && url === '/students') {
        return sendResponse(res, 200, students);
    }

    // POST: Add a new student
    if (method === 'POST' && url === '/students') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const data = JSON.parse(body);

                if (!data.name || !Number.isInteger(data.age) || data.age < 0) {
                    return sendResponse(res, 400, {
                        message: 'Valid name and age are required'
                    });
                }

                const newStudent = {
                    id: Date.now(),
                    name: data.name,
                    age: data.age
                };

                students.push(newStudent);

                sendResponse(res, 201, newStudent);

            } catch (error) {
                sendResponse(res, 400, {
                    message: 'Invalid JSON'
                });
            }
        });

        return;
    }

    // PUT: Update a student
    if (method === 'PUT' && url.startsWith('/students/')) {
        const id = Number(url.split('/')[2]);
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                const student = students.find(s => s.id === id);

                if (!student) {
                    return sendResponse(res, 404, {
                        message: 'Student not found'
                    });
                }

                if (!data.name || !Number.isInteger(data.age) || data.age < 0) {
                    return sendResponse(res, 400, {
                        message: 'Valid name and age are required'
                    });
                }

                student.name = data.name;
                student.age = data.age;

                sendResponse(res, 200, student);

            } catch (error) {
                sendResponse(res, 400, {
                    message: 'Invalid JSON'
                });
            }
        });

        return;
    }

    // DELETE: Remove a student
    if (method === 'DELETE' && url.startsWith('/students/')) {
        const id = Number(url.split('/')[2]);

        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return sendResponse(res, 404, {
                message: 'Student not found'
            });
        }

        students.splice(index, 1);

        return sendResponse(res, 200, {
            message: 'Student deleted'
        });
    }

    // Unknown route
    sendResponse(res, 404, {
        message: 'Route not found'
    });
});

// Start server
server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});