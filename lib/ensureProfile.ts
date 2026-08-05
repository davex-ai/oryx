import { connectDB } from "./mongodb";
import Profile from "@/models/Profile";
import { randomThemeId } from "./themes";

async function generateUsername(email: string): Promise<string> {
  const base = email
    .split("@")[0]
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 20) || "user";

  let candidate = base;
  let suffix = 0;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const exists = await Profile.findOne({ username: candidate });
    if (!exists) return candidate;
    suffix += 1;
    candidate = `${base}${suffix}`;
  }
}

export async function ensureProfile(userId: string, email: string) {
  await connectDB();

  const isFounder = Boolean(
    process.env.FOUNDER_USER_ID && process.env.FOUNDER_USER_ID === userId
  );

  const existing = await Profile.findOne({ userId });
  if (existing) {
    if (existing.isFounderChaosMode !== isFounder) {
      existing.isFounderChaosMode = isFounder;
      await existing.save();
    }
    return existing;
  }

  const username = await generateUsername(email);

  const profile = await Profile.create({
    userId,
    username,
    themeId: randomThemeId(),
    isFounderChaosMode: isFounder,
  });

  return profile;
}
