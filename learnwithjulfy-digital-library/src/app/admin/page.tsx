import { redirect } from "next/navigation"; import { isAdmin } from "../../lib/auth"; import { getPublications } from "../../lib/publications"; import AdminPanel from "./panel";
export const dynamic = "force-dynamic";
export default async function AdminPage(){ if(!(await isAdmin())) redirect("/admin/login"); return <AdminPanel initial={await getPublications()}/> }
