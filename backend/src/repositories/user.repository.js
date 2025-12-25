import { BaseRepository } from "./base.repository.js";
import User from "../models/user.model.js";

class UserRepository extends BaseRepository {
    constructor() {
        super(User);
    }

    findByEmail(email, { includeDeleted = false } = {}) {
        return this.findOne(
            { email },
            { includeDeleted }
        );
    }

    findByEmailWithPassword(email) {
        return this.model
            .findOne({ email, isDeleted: { $ne: true } })
            .select("+password");
    }

    markLastLogin(userId) {
        return this.updateById(userId, { lastLoginAt: new Date() });
    }
}

export default new UserRepository();