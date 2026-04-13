// @ts-nocheck
import { serverSupabaseServiceRole } from "#supabase/server";

export default defineEventHandler(async (event) => {
  const client = serverSupabaseServiceRole(event);
  const body = await readBody(event);

  // Szukamy gracza po guest_id
  const { data: existingPlayer } = await client
    .from("players")
    .select("*")
    .eq("guest_id", body.guestId)
    .single();

  if (!existingPlayer) {
    // Gracz nie istnieje — tworzymy nowy rekord
    await client.from("players").insert({
      guest_id: body.guestId,
      name: body.name,
      crab_color: body.crabColor,
      best_wpm: body.wpm,
      best_accuracy: body.accuracy,
    } as any);
  } else {
    // Gracz istnieje — aktualizujemy tylko jeśli wynik lepszy
    const updateData: Record<string, unknown> = {
      name: body.name,
      crab_color: body.crabColor,
      best_wpm:
        body.wpm > existingPlayer.best_wpm
          ? body.wpm
          : existingPlayer.best_wpm,
      best_accuracy:
        body.accuracy > existingPlayer.best_accuracy
          ? body.accuracy
          : existingPlayer.best_accuracy,
      updated_at: new Date().toISOString(),
    };
    await client
      .from("players")
      .update(updateData as never)
      .eq("guest_id", body.guestId);
  }

  // Zawsze dodajemy wpis do historii
  await client.from("game_history").insert({
    guest_id: body.guestId,
    wpm: body.wpm,
    raw_wpm: body.rawWpm,
    accuracy: body.accuracy,
    time_limit: body.timeLimit,
    correct_keystrokes: body.correctKeystrokes,
    incorrect_keystrokes: body.incorrectKeystrokes,
    missed_keystrokes: body.missedKeystrokes,
    extra_keystrokes: body.extraKeystrokes,
  });

  return { success: true };
});
