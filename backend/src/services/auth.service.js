import bcrypt from "bcrypt";
import {ApiError} from "../utils/index.js";
import userRepository from "../repositories/user.repository.js";
import {
    signAccessToken,
    signRefreshToken,
    verifyRefreshToken
} from "../utils/index.js";

const hashToken = (token) => bcrypt.hash(token, 10);
export const registerUser = async ({ name, email, password }) => {
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
        throw new ApiError(409, "Email already registered");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userRepository.create({
        name,
        email,
        password: hashedPassword
    });
    return {
        id: user._id,
        email: user.email
    };
};

export const loginUser = async (payload) => {
    const user = await userRepository.findByEmailWithPassword(email);
    if (!user) {
        throw new ApiError(401, "Invalid credentials");
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new ApiError(401, "Invalid credentials");
    }
    const accessToken = signAccessToken({
        userId: user._id,
        role: user.role
    });

    const refreshToken = signRefreshToken({
        userId: user._id
    });

    const hashedRefreshToken = await hashToken(refreshToken);

    await userRepository.updateById(user._id, {
        refreshToken: hashedRefreshToken,
        refreshTokenIssuedAt: new Date(),
        lastLoginAt: new Date()
    });

    return {
        accessToken,
        refreshToken
    };
};

export const refreshAccessToken = async (req) => {
    const oldToken =
        req.cookies?.refreshToken ||
        req.headers["x-refresh-token"];

    if (!oldToken) {
        throw new ApiError(401, "Refresh token missing");
    }

    let payload;
    try {
        payload = verifyRefreshToken(oldToken);
    } catch {
        throw new ApiError(401, "Invalid refresh token");
    }

    // IMPORTANT: explicitly fetch refresh token fields
    const user = await userRepository.model
        .findOne({ _id: payload.userId, isDeleted: { $ne: true } })
        .select("+refreshToken +refreshTokenIssuedAt");

    if (!user || !user.refreshToken) {
        throw new ApiError(401, "Invalid refresh token");
    }

    const isMatch = await bcrypt.compare(oldToken, user.refreshToken);
    if (!isMatch) {
        // Possible token reuse attack
        await userRepository.updateById(user._id, {
            refreshToken: null,
            refreshTokenIssuedAt: null
        });

        throw new ApiError(401, "Refresh token reuse detected");
    }

    // ROTATE TOKENS
    const newAccessToken = signAccessToken({
        userId: user._id,
        role: user.role
    });

    const newRefreshToken = signRefreshToken({
        userId: user._id
    });

    const hashedNewRefreshToken = await hashToken(newRefreshToken);

    await userRepository.updateById(user._id, {
        refreshToken: hashedNewRefreshToken,
        refreshTokenIssuedAt: new Date()
    });

    return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken
    };
};

export const logoutUser = async (req) => {
    const userId = req.user?.userId;
    if (!userId) return;

    await userRepository.updateById(userId, {
        refreshToken: null,
        refreshTokenIssuedAt: null
    });
};