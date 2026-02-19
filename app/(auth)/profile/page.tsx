// app/(auth)/profile/page.tsx (updated to use proxy on server)
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

async function getUserProfile() {
  const cookieStore = cookies();


  // Use proxy URL instead of BACKEND_URL
  const res = await fetch("http://localhost:3000/api/auth/me", { // or process.env.NEXT_PUBLIC_APP_URL + "/api/auth/me"
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  if (!res.ok) return null;

  return res.json();
}

export default async function ProfilePage() {
  const profile = await getUserProfile();

  if (!profile) {
    redirect("/login");
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">My Profile</h1>

      <div className="grid gap-6">
        <div className="border rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-muted-foreground">Full Name</dt>
              <dd className="font-medium">{profile.data?.fullname}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Role</dt>
              <dd className="font-medium capitalize">{profile.data?.role.replace("_", " ")}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Phone</dt>
              <dd className="font-medium">{profile.data?.phone_number || "—"}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Email</dt>
              <dd className="font-medium">{profile.data?.email || "—"}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Employee Code</dt>
              <dd className="font-medium">{profile.data?.emp_number || "—"}</dd>
            </div>
          </dl>
        </div>

        {/* Add password change form if needed */}
      </div>
    </div>
  );
}