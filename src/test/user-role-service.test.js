import * as chai from "chai";
import * as sinon from "sinon";
import * as userRoleService from "../services/user-role-service.js"; // Import the user service
import { UserRole } from "../database/user-role-model.js"; // Import the user model
import { User } from "../database/user-model.js"; // Import the user model

const { expect } = chai;

describe("UserRoleService", function () {
	
	const adminRole = {
		roleName: "admin", // required
		description: "Administrator role with full permissions"
	};

	const userRole = {
		roleName: "user", // required
		description: "Standard user role with limited permissions"
	};	

	const guestRole = {
		roleName: "guest", // required
		description: "Guest role with minimal permissions"
	};

	beforeEach((done) => {
		UserRole.deleteMany().then(() => done());    
	});

	afterEach(() => {
		sinon.restore();
	});
	
	describe("createUserRole", function () {
		it("should create a new user role and return it", async function () {
			const body = adminRole;
			const result = await userRoleService.createUserRole(body);
			expect(result).to.have.property('id');
			expect(result.roleName).to.equal("admin");
			expect(result.description).to.equal("Administrator role with full permissions");
		});

		it("should throw an error if required fields are missing", async function () {
			const body = { description: "No role name provided" }; // Missing required fields
			try {
				await userRoleService.createUserRole(body);
			} catch (error) {
				expect(error.message).to.equal('Missing required fields');
			}
		});

		it("should throw an error if the user role already exists", async function () {
			const body = adminRole;
			await userRoleService.createUserRole(body); // Create the role first
			try {
				await userRoleService.createUserRole(body); // Try to create it again
			} catch (error) {
				expect(error.message).to.equal('Failed to create user role. This role already exists.');
			}
		});
	});

	describe("getUserRoles", function () {
		it("should return all user roles", async function () {
			await userRoleService.createUserRole(adminRole);
			await userRoleService.createUserRole(userRole);
			const result = await userRoleService.getUserRoles();
			expect(result).to.be.an('array').that.has.lengthOf(2);
		});

		it("should throw an error if no roles are found", async function () {
			try {
				await userRoleService.getUserRoles();
			} catch (error) {
				expect(error.message).to.equal('No roles found');
			}
		});
	});

	describe("getUserRoleByName", function () {
		it("should return a user role by name", async function () {
			const body = guestRole;
			await userRoleService.createUserRole(body);
			const result = await userRoleService.getUserRoleByName("guest");
			expect(result).to.have.property('id');
			expect(result.roleName).to.equal("guest");
		});

		it("should throw an error if the role is not found", async function () {
			try {
				await userRoleService.getUserRoleByName("nonexistent");
			} catch (error) {
				expect(error.message).to.equal('User role with name nonexistent not found');
			}
		});
	});

	describe("deleteUserRole", function () {
		it("should delete a user role by name", async function () {
			const body = userRole;
			await userRoleService.createUserRole(body);
			const result = await userRoleService.deleteUserRole("user");
			expect(result).to.have.property('id');
			expect(result.roleName).to.equal("user");
		});

		it("should throw an error if trying to delete the admin role", async function () {
			try {
				await userRoleService.deleteUserRole("admin");
			} catch (error) {
				expect(error.message).to.equal('Cannot delete admin role');
			}
		});

		it("should throw an error if the role is assigned to existing users", async function () {
			const body = userRole;
			await userRoleService.createUserRole(body);
			// Simulate a user assigned to this role
			await User.create({ username: "testuser", password: "password123", email: "	testuser@example.com", roleId: userRole._id });	
			try {
				await userRoleService.deleteUserRole("user");
			} catch (error) {
				expect(error.message).to.equal('Cannot delete role user as it is assigned to existing users');
			}
		});
		
		it("should throw an error if the role is not found", async function () {
			try {
				await userRoleService.deleteUserRole("nonexistent");
			} catch (error) {
				expect(error.message).to.equal('User role with name nonexistent not found');
			}
		});
	});
});