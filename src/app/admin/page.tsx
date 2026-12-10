import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/admin/AdminPortalClient";
import { getAuthenticatedAdminFromRequest } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel — Quotations | OperateServices",
  description: "Protected administrator panel for OperateServices quotations.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const initialUser = await getAuthenticatedAdminFromRequest();
  return <AdminPortalClient initialUser={initialUser} />;
}
