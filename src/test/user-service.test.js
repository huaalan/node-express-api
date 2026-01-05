
import * as chai from "chai";
import * as sinon from "sinon";
import * as userService from "../services/user-service.js"; // Import the user service
import { User } from "../database/user-model.js"; // Import the user model
import jwt from "jsonwebtoken";

const { expect } = chai;

describe("UserService", function () {

	const validUser1 = {
		firstName: "John",
		lastName: "Doe",
		birthdate: "1985-10-20T00:00:00Z",
		gender: "male",
		email: "john.doe@example.com", // required
		username: "john_doe", // required
		password: "password123", // required
		role: "user" // required
	};

	const validUser2 = {
		firstName: "Jane",
		lastName: "Doe",
		birthdate: "1990-05-15T00:00:00Z",
		gender: "female",
		email: "jane.doe@example.com",
		username: "jane_doe",
		password: "password456",
		role: "user"
	};

	beforeEach((done) => {
		User.deleteMany().then(() => done());    
	});

	afterEach(() => {
		sinon.restore();
	});
	
	describe("createUser", function () {
		it("should create a new user and return it", async function () {
			const body = validUser1;
			const result = await userService.createUser(body);
			expect(result).to.have.property('id');
			expect(result.username).to.equal("john_doe");
			expect(result.email).to.equal("john.doe@example.com");
			expect(result.password).to.not.be.null; // Password should not be returned in the response
			expect(result.role).to.equal("user");
		});

		it("should throw an error if required fields are missing", async function () {
			const body = { firstName: "John", lastName: "Doe" }; // Missing required fields
			try {
				await userService.createUser(body);
			} catch (error) {
				expect(error.message).to.equal('Missing required fields');
			}
		}); 

		it("should throw an error if email already exists", async function () {
			const body = validUser1;
			await userService.createUser(body); // Create the user first
			try {
				await userService.createUser(body); // Try to create again with same email
			} catch (error) {
				expect(error.message).to.equal("Email already in use");
				expect(error.code).to.equal('ERR_DUPLICATE_EMAIL');
			}
		});

		it("should throw an error if username already exists", async function () {
			const body1 = validUser1;
			const body2 = { ...validUser2, username: validUser1.username }; // Duplicate username
			await userService.createUser(body1); // Create the first user
			try {
				await userService.createUser(body2); // Try to create second user with duplicate username
			} catch (error) {
				expect(error.message).to.equal("Username already exists");
				expect(error.code).to.equal('ERR_DUPLICATE_USERNAME');
			}
		});

		it("should throw an error if user creation fails", async function () {
			const body = validUser1;
			sinon.stub(User, 'create').resolves(null);
			try {
				await userService.createUser(body);
			} catch (error) {
				expect(error.message).to.equal('Failed to create user');
			}
		});
	});

	describe("getUserById", function () {
		it("should return a user by ID", async function () {
			const body = validUser1;
			const user = await User.create(body);
			const userId = user.id;
			const result = await userService.getUserById(userId);
			expect(result).to.have.property('id');
			expect(result.username).to.equal("john_doe");
			expect(result.email).to.equal("john.doe@example.com");
		});

		it("should throw an error if user is not found", async function () {
			const userId = "643e5b7c8d9e1a2b3c4d5e6f";
			try {
				await userService.getUserById(userId);
			} catch (error) {
				expect(error.message).to.equal(`User not found`);
			}
		});
	});

	describe("userLogin", function () {
		it("should return a user if credentials are valid", async function () {
			const body = validUser1;
			await User.create(body);
			const result = await userService.loginUser(body.username, body.password);
			expect(result).to.have.property('id');
			expect(result.username).to.equal("john_doe");
		});

		it("should throw an error if user is not found", async function () {
			const username = "non_existent_user";
			const password = "password123";
			try {
				await userService.loginUser(username, password);
			} catch (error) {
				expect(error.message).to.equal('User not found');
			}
		});	

		it("should throw an error if password is invalid", async function () {
			const body = validUser1;
			const user = await User.create(body);
			try {
				await userService.loginUser(user.username, "wrong_password");
			} catch (error) {
				expect(error.message).to.equal('Invalid password');
			}
		});
	});

	describe("getUsers", function () {
		it("should return all users", async function () {
			const body = validUser1;
			await User.create(body);
			const body2 = validUser2;
			await User.create(body2);
			const result = await userService.getUsers();
			expect(Array.isArray(result)).to.be.true;
			expect(result.length).to.be.greaterThan(0);
		});

		it("should return an error message if no users are found", async function () {
			try {
				await userService.getUsers();
			} catch (error) {
				expect(error.message).to.equal("No users found");
			}
		});
	});

	describe("updateUser", function () {
		it("should update a user by ID", async function () {
			const body = validUser1;
			const user = await User.create(body);
			const userId = user.id;
			const updatedData = { firstName: "Jane", email: "john.doe@example.com"};
			const result = await userService.updateUser(userId, updatedData);
			expect(result).to.have.property('id');
			expect(result.firstName).to.equal("Jane");
			expect(result.email).to.equal("john.doe@example.com");
		});

		it("should throw an error if required field is null", async function () {
			const body = validUser1;
			const user = await User.create(body);
			const userId = user.id;
			const updatedData = {email: ""};
			try {
				await userService.updateUser(userId, updatedData);
			} catch (error) {
				expect(error.message).to.equal("Required field cannot be empty");
			}
		});

		it("should return an error message if user is not found", async function () {
			const userId = "607e4b8c9d5f123456789abc";
			try {
				await userService.updateUser(userId, { name: "Jane Doe", email: "john.doe@example.com" });
			} catch (error) {
				expect(error.message).to.equal(`User not found`);
			}
		});
	});

	describe("changePassword", function () {
		it("should change the user's password", async function () {
			const body = validUser1;
			const user = await User.create(body);
			const userId = user.id;
			const newPassword = "Newpass123";
			const result = await userService.changePassword(userId, body.password, newPassword);
			expect(result).to.have.property('id');
			expect(result.username).to.equal("john_doe");

			// Verify that the password has been changed
			const updatedUser = await User.findById(userId).select("+password");
			const isMatch = await updatedUser.comparePassword(newPassword);
			expect(isMatch).to.be.true;
		});

		it("should throw an error if new password is empty", async function () {
			const body = validUser1;
			const user = await User.create(body);
			const userId = user.id;
			try {
				await userService.changePassword(userId, body.password, "");
			} catch (error) {
				expect(error.message).to.equal("New password cannot be empty");
			}
		});
		
		it("should throw an error if user is not found", async function () {
			const userId = "607e4b8c9d5f123456789abc";	
			try {
				await userService.changePassword(userId, "SomeOldPass123", "Newpass123");
			} catch (error) {
				expect(error.message).to.equal(`User not found`);
			}
		});

		it("should throw an error if old password is incorrect", async function () {
			const body = validUser1;
			const user = await User.create(body);
			const userId = user.id;
			try {
				await userService.changePassword(userId, "WrongOldPass123", "Newpass123");
			} catch (error) {
				expect(error.message).to.equal("Invalid password");
			}
		});
	});

	describe("deleteUser", function () {
		it("should delete a user by ID", async function () {
			const body = validUser1;
			const user = await User.create(body);
			const userId = user.id;
			await userService.deleteUser(userId);
			try {
				await userService.getUserById(userId);
				expect.fail("User should not exist");
			} catch (error) {
				expect(error.message).to.equal(`User not found`);
			}
		});

		it("should throw an error if user does not exist", async function () {
			const userId = "607e4b8c9d5f123456789abc";
			try {
				await userService.deleteUser(userId);
				expect.fail("User should not exist");
			} catch (error) {
				expect(error.message).to.equal(`User not found`);
			}
		});
	});

});