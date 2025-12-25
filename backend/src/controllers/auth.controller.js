import { ApiResponse, asyncHandler } from "../utils/index.js";
import {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser
} from "../services/auth.service.js";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict"
};

export const register = asyncHandler(async (req, res) => {
    const data = await registerUser(req.body);

    return res
        .status(201)
        .json(new ApiResponse(201, data, "User registered successfully"));
});

export const login = asyncHandler(async (req, res) => {
    const { accessToken, refreshToken } = await loginUser(req.body);
    res.cookie("refreshToken", refreshToken, cookieOptions);
    return res
        .status(200)
        .json(new ApiResponse(200, { accessToken }, "Login successful"));
});

export const refreshToken = asyncHandler(async (req, res) => {
    const { accessToken, refreshToken } =
        await refreshAccessToken(req);
    res.cookie("refreshToken", refreshToken, cookieOptions);
    return res
        .status(200)
        .json(new ApiResponse(200, { accessToken }, "Token refreshed"));
});

export const logout = asyncHandler(async (req, res) => {
    await logoutUser(req);
    res.clearCookie("refreshToken");
    return res
        .status(200)
        .json(new ApiResponse(200, null, "Logout successful"));
});
