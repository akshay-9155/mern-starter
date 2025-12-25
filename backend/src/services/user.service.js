import {ApiError} from "../utils/index.js";
import userRepository from "../repositories/user.repository.js";

export const getUserById = async (userId) => {
    const user = await userRepository.findById(userId);
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    return user;
};

export const getUsersPaginated = async ({
    page = 1,
    limit = 10,
    sort = "createdAt",
    order = "desc"
}) => {
    const skip = (page - 1) * limit;

    const sortObj = {
        [sort]: order === "asc" ? 1 : -1
    };

    const [items, total] = await Promise.all([
        userRepository.find(
            {},
            {
                limit,
                skip,
                sort: sortObj
            }
        ),
        userRepository.count({})
    ]);

    return {
        items,
        meta: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    };
};

export const updateUser = async (userId, payload) => {
    const updatedUser = await userRepository.updateById(userId, payload);

    if (!updatedUser) {
        throw new ApiError(404, "User not found");
    }

    return updatedUser;
};

export const softDeleteUser = async (userId) => {
    const deletedUser = await userRepository.softDeleteById(userId);

    if (!deletedUser) {
        throw new ApiError(404, "User not found");
    }

    return deletedUser;
};
