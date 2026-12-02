import { AdminMatchDetailView } from "@/modules/admin/components/admin-match-detail-view";
export default async function Page({ params }: { params: Promise<{ matchId: string }> }) { const { matchId } = await params; return <AdminMatchDetailView matchId={matchId} />; }
