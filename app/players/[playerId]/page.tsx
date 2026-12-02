import { PlayerProfileView } from "@/modules/player-profile/components/player-profile-view";
export default async function Page({ params }: { params: Promise<{ playerId: string }> }) { const { playerId } = await params; return <PlayerProfileView mode="public" playerId={playerId} />; }
