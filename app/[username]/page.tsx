import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import Profile from "@/models/Profile";
import ProfileView from "@/components/ProfileView";
import { backfillProfile } from "@/lib/backfillProfile";

async function getProfile(username: string) {
  await connectDB();
  const profile = await Profile.findOne({ username: username.toLowerCase() });
  if (!profile) return null;
  await backfillProfile(profile);
  return profile.toObject();
}

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const profile = await getProfile(username);

  if (!profile) notFound();

  const data = JSON.parse(JSON.stringify(profile));

  return <ProfileView profile={data} />;
}
