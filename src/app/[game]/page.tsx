import { notFound } from 'next/navigation'
import { isGameType } from '@/lib/game/config'
import { SetupScreen } from '@/components/setup/SetupScreen'

export default async function GameSetupPage({
  params,
}: {
  params: Promise<{ game: string }>
}) {
  const { game } = await params
  if (!isGameType(game)) notFound()

  return <SetupScreen game={game} />
}
