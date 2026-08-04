import { getAuthSDK } from "./auth";
import { getAccessToken } from "./cookies";

import jwt from "jsonwebtoken";

interface AccessTokenPayload {
  sub: string; // user id
  email: string;
  tenantId: string;
  [key: string]: any;
}

export async function getCurrentUser(): Promise<AccessTokenPayload | null> {
  const token = await getAccessToken();
  if (!token) return null;

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as AccessTokenPayload;
    return payload;
  } catch {
    return null;
  }
}

export async function requireAuthReady() {
  await getAuthSDK();
}
