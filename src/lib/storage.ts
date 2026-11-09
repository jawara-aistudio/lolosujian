import { ExamSessionState, FlashcardItem } from '@/types/exam';

const ACTIVE_SESSION_KEY = 'lolosujian_active_session';
const HISTORY_KEY = 'lolosujian_exam_history';
const FLASHCARDS_KEY = 'lolosujian_flashcards';
const SELECTED_FORMATION_KEY = 'lolosujian_target_formation';

export function saveActiveSession(session: ExamSessionState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
  } catch (err) {
    console.error('Failed to save session to localStorage:', err);
  }
}

export function loadActiveSession(): ExamSessionState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to parse active session:', err);
    return null;
  }
}

export function clearActiveSession(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(ACTIVE_SESSION_KEY);
  } catch (err) {
    console.error('Failed to clear active session:', err);
  }
}

export function saveExamToHistory(historyRecord: any): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.unshift(historyRecord);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 30))); // simpan 30 riwayat terakhir
  } catch (err) {
    console.error('Failed to save exam history:', err);
  }
}

export function loadExamHistory(): any[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveFlashcardsProgress(cards: FlashcardItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(FLASHCARDS_KEY, JSON.stringify(cards));
  } catch (err) {
    console.error('Failed to save flashcards:', err);
  }
}

export function loadFlashcardsProgress(): FlashcardItem[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(FLASHCARDS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveTargetFormation(formationId: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SELECTED_FORMATION_KEY, formationId);
  } catch (err) {
    console.error('Failed to save target formation:', err);
  }
}

export function loadTargetFormation(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(SELECTED_FORMATION_KEY);
  } catch {
    return null;
  }
}
