About
This project is a user management API built with Node.js and Express. It uses MongoDB as the database to store user data.
We are using this project to practice building test cases while building security.

Installation
To install the dependencies, use the following command:
npm install
Running the server
To run the server, use the following command:
npm start
The server will start on port 3000 by default.
API Endpoints
This project provides the following API endpoints:
- POST /user/register: Create a new user
- PUT /user/:id
- GET /user/:id: Get a user by ID
- GET /user: Get all users

Testing
This projected uses chai and sinon for testing. It also uses MongoDB Memory Server to create a temporary database for testing purposes.
To run the tests, use the following command:
npm test
This will execute all the tests in the `test` directory and output the results. The tests are written using Mocha and Chai for assertions.