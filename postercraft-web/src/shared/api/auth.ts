import request from './request';
import type { LoginResponse, User } from '@/shared/types';

// 登录
export const login = (payload: { email: string; password: string }): Promise<LoginResponse> => {
  return request.post<typeof payload, LoginResponse>('/auth/login', payload);
};

// 注册
export const register = (payload: {
  email: string;
  password: string;
  nickname: string;
}): Promise<void> => {
  return request.post<typeof payload, unknown>('/auth/register', payload).then(() => { });
};

// 获取当前用户信息
export const getProfile = (): Promise<User> => {
  return request.get<User, User>('/auth/me');
};

// 更新个人资料（昵称 / 头像）
export const updateProfile = (payload: {
  nickname?: string;
  avatar?: string;
}): Promise<User> => {
  return request.post<typeof payload, User>('/auth/profile', payload);
};

// 修改密码
export const changePassword = (payload: {
  oldPassword: string;
  newPassword: string;
}): Promise<void> => {
  return request
    .post<typeof payload, unknown>('/auth/change-password', payload)
    .then(() => { });
};

