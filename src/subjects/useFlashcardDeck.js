import { useCallback, useEffect, useMemo, useState } from "react";
import { buildSparkHash, readSparkHashRoute, subscribeSparkRoute } from "../routing/sparkRoutingV270";

function readPosition(route, path) {
  const params = route.path === path ? route.params : null;
  return { section: params?.get("section") || "all", card: params?.get("card") || "" };
}

export function useFlashcardDeck(subjectId, allCards) {
  const path = `/dashboard/flashcards/${subjectId}`;
  const [position, setPosition] = useState(() => readPosition(readSparkHashRoute(), path));
  useEffect(() => {
    const sync = route => {
      if (route.path === path) setPosition(readPosition(route, path));
    };
    sync(readSparkHashRoute());
    return subscribeSparkRoute(sync);
  }, [path]);

  // Resolve the requested card once the local or remote lesson bank is ready.
  const sectionId = useMemo(() => {
    const section = position.section.toLowerCase();
    return allCards.find(card => card.sectionId?.toLowerCase() === section)?.sectionId || "all";
  }, [allCards, position.section]);
  const cards = useMemo(() => sectionId === "all"
    ? allCards
    : allCards.filter(card => card.sectionId === sectionId), [allCards, sectionId]);
  const index = position.card ? Math.max(0, cards.findIndex(card => card.id === position.card)) : 0;

  const select = useCallback((section, card = "") => {
    setPosition({ section, card });
    const route = readSparkHashRoute();
    if (route.path !== path) return;
    const params = route.params;
    if (section === "all") params.delete("section");
    else params.set("section", section);
    if (card) params.set("card", card);
    else params.delete("card");
    // Card turns must not trigger the app-wide page scroll reset or fill Back history.
    window.history.replaceState(window.history.state, "", buildSparkHash(path, params));
  }, [path]);

  const setSectionId = useCallback(section => {
    if (section !== sectionId) select(section);
  }, [sectionId, select]);
  const move = useCallback(direction => {
    const next = index + (direction === "next" ? 1 : -1);
    if (!cards[next]) return false;
    select(sectionId, cards[next].id);
    return true;
  }, [cards, index, sectionId, select]);

  return { cards, current: cards[index], index, move, sectionId, setSectionId };
}

export function useFlashcardReviews(supabase, userId, subjectId) {
  const [reviewed, setReviewed] = useState(new Set());
  useEffect(() => {
    let cancelled = false;
    setReviewed(new Set());
    if (!userId || !subjectId || !supabase?.from) return undefined;

    // A slow or failed progress read must not block a locally available deck.
    async function load() {
      const { data, error } = await supabase.from("spark_subject_progress")
        .select("activity_key,completed")
        .eq("user_id", userId)
        .eq("subject_id", subjectId)
        .eq("activity_type", "flashcard_review")
        .eq("completed", true);
      if (cancelled || error) return;
      const keys = (data || []).map(row => row.activity_key).filter(Boolean);
      setReviewed(current => new Set([...current, ...keys]));
    }
    load().catch(error => {
      if (!cancelled) console.warn("Could not load flashcard reviews", error);
    });
    return () => { cancelled = true; };
  }, [subjectId, supabase, userId]);
  return [reviewed, setReviewed];
}
