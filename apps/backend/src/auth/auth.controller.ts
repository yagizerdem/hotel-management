import { Controller, Get, Post, Body, Res, Cookies } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import type { Response } from 'express';
import { decodeJwt } from 'jose';
import {
  createRegisterSchema,
  type RegisterResponse,
  ApiResponse,
  type RegisterInput,
  type LoginResponse,
  createLoginSchema,
  type LoginInput,
} from '@hotel-management/shared';
import { User, UserTyeps } from '../models/user.model.js';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { generateToken, validateToken } from '../lib/jwt.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly adapterHost: HttpAdapterHost,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}

  @Post('signup')
  async signup(
    @Body({ schema: createRegisterSchema() }) createUserDto: RegisterInput,
  ): Promise<ApiResponse<RegisterResponse>> {
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const userFromDb = await this.userModel.create({
      email: createUserDto.email,
      userName: createUserDto.userName,
      firstName: createUserDto.firstName,
      lastName: createUserDto.lastName,
      passwordHash: hashedPassword,
      userType: UserTyeps.CLIENT,
    });

    return ApiResponse.created<RegisterResponse>({
      _id: userFromDb._id.toString(),
      email: userFromDb.email,
      firstName: userFromDb.firstName,
      lastName: userFromDb.lastName,
      userName: userFromDb.userName,
    });
  }

  @Post('signin')
  async signin(
    @Body({ schema: createLoginSchema() }) loginUserDto: LoginInput,
    @Res({ passthrough: true }) response: Response,
  ): Promise<ApiResponse<LoginResponse>> {
    const userFromDb = await this.userModel
      .findOne({
        email: loginUserDto.email,
      })
      .select('+passwordHash');

    if (!userFromDb) {
      return ApiResponse.unauthorized('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(
      loginUserDto.password,
      userFromDb.passwordHash,
    );

    if (!isPasswordValid) {
      return ApiResponse.unauthorized('Invalid email or password');
    }

    const token = await generateToken({
      sub: userFromDb._id.toString(),
    });

    const { exp } = decodeJwt(token);

    this.adapterHost.httpAdapter.setCookie(response, 'token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      expires: new Date(exp! * 1000),
    });

    return ApiResponse.ok<LoginResponse>({
      _id: userFromDb._id.toString(),
      email: userFromDb.email,
      firstName: userFromDb.firstName,
      lastName: userFromDb.lastName,
      userName: userFromDb.userName,
    });
  }

  @Post('signout')
  async signout(
    @Res({ passthrough: true }) response: Response,
  ): Promise<ApiResponse<null>> {
    this.adapterHost.httpAdapter.setCookie(response, 'token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      expires: new Date(0),
    });

    return ApiResponse.ok<null>(null);
  }

  @Get('me')
  async me(
    @Cookies('token') token?: string,
  ): Promise<ApiResponse<LoginResponse>> {
    if (!token) {
      return ApiResponse.unauthorized('Not authenticated');
    }

    const payload = await validateToken(token);
    if (!payload) {
      return ApiResponse.unauthorized('Not authenticated');
    }

    const userFromDb = await this.userModel.findById(payload.sub);
    if (!userFromDb) {
      return ApiResponse.unauthorized('Not authenticated');
    }

    return ApiResponse.ok<LoginResponse>({
      _id: userFromDb._id.toString(),
      email: userFromDb.email,
      firstName: userFromDb.firstName,
      lastName: userFromDb.lastName,
      userName: userFromDb.userName,
    });
  }
}
