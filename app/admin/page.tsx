import type { Metadata } from "next";
import AdminPanel from "@/components/admin/AdminPanel";
import LoginForm from "@/components/admin/LoginForm";
import { isAdmin } from "@/lib/admin/auth";
import { getSavedNews, getSavedPhotos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false }, // keep Google away from this page
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  return (
    <section className="py-16">
      <div className="container-x">
        <Content />
      </div>
    </section>
  );
}

async function Content() {
  if (!(await isAdmin())) return <LoginForm />;

  try {
    const [posts, photos] = await Promise.all([getSavedNews(), getSavedPhotos()]);
    return <AdminPanel posts={posts} photos={photos} />;
  } catch (error) {
    console.error("Admin could not reach Firebase:", error);
    return (
      <p className="text-center font-semibold text-red-700">
        Could not connect to the database. Please try again later.
      </p>
    );
  }
}
