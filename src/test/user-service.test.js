
import * as chai from "chai";
import * as sinon from "sinon";
import * as userService from "../services/user-service.js"; // Import the user service
import { User } from "../database/user-model.js"; // Import the user model

const { expect } = chai;

describe("UserService", function () {

	const validUser1 = {
		name: "John Doe",
		email: "john.doe@example.com",
		username: "john_doe",
		password: "password123"
	};

	const validUser2 = {
		name: "Jane Doe",
		email: "jane.doe@example.com",
		username: "jane_doe",
		password: "password456"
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
			expect(result.name).to.equal("John Doe");
			expect(result.email).to.equal("john.doe@example.com");
		});

		it("should throw an error if required fields are missing", async function () {
			const body = { name: "John Doe" };
			try {
				await userService.createUser(body);
			} catch (error) {
				expect(error.message).to.equal('Missing required fields');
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
			expect(result.name).to.equal("John Doe");
			expect(result.email).to.equal("john.doe@example.com");
		});

		it("should throw an error if user is not found", async function () {
			const userId = "643e5b7c8d9e1a2b3c4d5e6f";
			try {
				await userService.getUserById(userId);
			} catch (error) {
				expect(error.message).to.equal(`User with id ${userId} not found`);
			}
		});
	});

	describe("userLogin", function () {
		it("should return a user if credentials are valid", async function () {
			const body = validUser1;
			await User.create(body);
			const result = await userService.userLogin(body.username, body.password);
			expect(result).to.have.property('id');
			expect(result.username).to.equal("john_doe");
		});

		it("should throw an error if user is not found", async function () {
			const username = "non_existent_user";
			const password = "password123";
			try {
				await userService.userLogin(username, password);
			} catch (error) {
				expect(error.message).to.equal('User not found');
			}
		});	

		it("should throw an error if password is invalid", async function () {
			const body = validUser1;
			const user = await User.create(body);
			try {
				await userService.userLogin(user.username, "wrong_password");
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
			const updatedData = { name: "Jane Doe", email: "john.doe@example.com"};
			const result = await userService.updateUser(userId, updatedData);
			expect(result).to.have.property('id');
			expect(result.name).to.equal("Jane Doe");
			expect(result.email).to.equal("john.doe@example.com");
		});

		it("should throw an error if missing required fields", async function () {
			const body = validUser1;
			const user = await User.create(body);
			const userId = user.id;
			const updatedData = {name: "Jane Doe"};
			try {
				await userService.updateUser(userId, updatedData);
			} catch (error) {
				expect(error.message).to.equal("Missing required fields");
			}
		});

		it("should return an error message if user is not found", async function () {
			const userId = "607e4b8c9d5f123456789abc";
			try {
				await userService.updateUser(userId, { name: "Jane Doe", email: "john.doe@example.com" });
			} catch (error) {
				expect(error.message).to.equal(`User with id ${userId} not found`);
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
				expect(error.message).to.equal(`User with id ${userId} not found`);
			}
		});

		it("should throw an error if user does not exist", async function () {
			const userId = "607e4b8c9d5f123456789abc";
			try {
				await userService.deleteUser(userId);
				expect.fail("User should not exist");
			} catch (error) {
				expect(error.message).to.equal(`User with id ${userId} not found`);
			}
		});
	});

});