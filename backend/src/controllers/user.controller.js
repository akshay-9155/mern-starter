import {asyncHandler, ApiResponse} from "../utils/index.js";
import {
    getUserById,
    getUsersPaginated,
    updateUser,
    softDeleteUser
} from "../services/user.service.js";

export const getMyProfile = asyncHandler(async (req, res) => {
    const user = await getUserById(req.user.userId);

    return res.status(200).json(
        new ApiResponse(200, user, "Profile fetched successfully")
    );
});

export const getAllUsers = asyncHandler(async (req, res) => {
    const data = await getUsersPaginated(req.query);

    return res.status(200).json(
        new ApiResponse(200, data, "Users fetched successfully")
    );
});

export const updateUserById = asyncHandler(async (req, res) => {
    const user = await updateUser(req.params.id, req.body);

    return res.status(200).json(
        new ApiResponse(200, user, "User updated successfully")
    );
});

export const deleteUserById = asyncHandler(async (req, res) => {
    await softDeleteUser(req.params.id);

    return res.status(200).json(
        new ApiResponse(200, null, "User deleted successfully")
    );
});