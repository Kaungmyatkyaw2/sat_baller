import { AdminMatchEditView } from "@/modules/admin/components/admin-match-edit-view";
export default async function Page({ params }: { params: Promise<{ matchId: string }> }) { const { matchId } = await params; return <AdminMatchEditView matchId={matchId} />; }
