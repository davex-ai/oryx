import {
  AuthSDK,
  MongooseUserAdapter,
  MockEmailAdapter,
  SmtpAdapter,
} from "trustlyx";
import { connectDB } from "./mongodb";

const TENANT_ID = "default";

declare global {
  var _authSDK: AuthSDK | undefined;
}

function buildSDK() {
  const useSmtp = Boolean(process.env.SMTP_HOST);

  return new AuthSDK({
    jwtSecret: process.env.JWT_SECRET!,
    refreshSecret: process.env.REFRESH_SECRET!,
    appUrl: process.env.APP_URL || "http://localhost:3000",

    userAdapter: new MongooseUserAdapter(),

    adapters: {
      email: useSmtp
        ? new SmtpAdapter({
            host: process.env.SMTP_HOST!,
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_SECURE === "true",
            auth: {
              user: process.env.SMTP_USER!,
              pass: process.env.SMTP_PASS!,
            },
            from: process.env.EMAIL_FROM || "no-reply@example.com",
          })
        : new MockEmailAdapter(),
    },

    providers: {
      google: process.env.GOOGLE_CLIENT_ID
        ? {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            redirectUri: `${process.env.APP_URL || "http://localhost:3000"}/api/auth/google/callback`,
          }
        : undefined,
      github: process.env.GITHUB_CLIENT_ID
        ? {
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
            redirectUri: `${process.env.APP_URL || "http://localhost:3000"}/api/auth/github/callback`,
          }
        : undefined,
    },

    getTenant: () => TENANT_ID,
  });
}

export async function getAuthSDK(): Promise<AuthSDK> {
  await connectDB();
  if (!global._authSDK) {
    global._authSDK = buildSDK();
  }
  return global._authSDK;
}

export { TENANT_ID };
