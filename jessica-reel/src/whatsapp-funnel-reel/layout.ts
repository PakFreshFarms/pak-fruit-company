// World layout of the funnel map (world units; camera zoom 1 = 1 px).
export const CW = 600, CH = 760;
export const COLS = [0, 720, 1440];
export const ROWS = [0, 1150, 2300];
export type CardId = 'buyer' | 'ad' | 'chat' | 'form' | 'homes' | 'crm' | 'ai' | 'calendar' | 'reminder';
export const ORDER: CardId[] = ['buyer', 'ad', 'chat', 'form', 'homes', 'crm', 'ai', 'calendar', 'reminder'];
export const GRID: Record<CardId, [number, number]> = {buyer: [0, 0], ad: [1, 0], chat: [2, 0], form: [2, 1], homes: [1, 1], crm: [0, 1], ai: [0, 2], calendar: [1, 2], reminder: [2, 2]};
export const cardPos = (id: CardId) => ({x: COLS[GRID[id][0]], y: ROWS[GRID[id][1]]});
export const TITLE = {x: 0, y: -560, w: COLS[2] + CW, h: 380};
export const CTA = {x: 720, y: 4000, w: CW, h: CH};
export const MAP_BOUNDS = {x0: 0, x1: COLS[2] + CW, y0: TITLE.y, y1: ROWS[2] + CH};
/** Camera centre for a focus target at a zoom: cards land with their top at y=360 on screen. */
export const focusPoint = (focus: string, zoom: number) => {
  if (focus === 'map') return {x: (MAP_BOUNDS.x0 + MAP_BOUNDS.x1) / 2, y: MAP_BOUNDS.y1 - 560 / zoom};
  if (focus === 'cta') return {x: CTA.x + CW / 2, y: CTA.y + CH / 2 - 60 / zoom};
  const p = cardPos(focus as CardId);
  return {x: p.x + CW / 2, y: p.y + (960 - 360) / zoom};
};
export const LABELS: Record<CardId, {badge: string; label: string; tag: string; title: string; icon: string}> = {
  buyer: {badge: '✓', label: 'Buyer', tag: 'YOUR BUYER', title: 'Meet Emma', icon: '👋'},
  ad: {badge: '1', label: 'Ad', tag: 'STEP 1 OF 6', title: 'The ad', icon: '📣'},
  chat: {badge: '2', label: 'Chat', tag: 'STEP 2 OF 6', title: 'One tap', icon: '💬'},
  form: {badge: '3', label: 'Short Form', tag: 'STEP 3 OF 6', title: 'A short form', icon: '📝'},
  homes: {badge: '4', label: 'Matching Homes', tag: 'STEP 4 OF 6', title: 'Homes that fit', icon: '🏡'},
  crm: {badge: '5', label: 'Saved in CRM', tag: 'STEP 5 OF 6', title: 'Saved in the CRM', icon: '🗂️'},
  ai: {badge: '6', label: 'AI Reply', tag: 'STEP 6 OF 6', title: 'The AI reply', icon: '🤖'},
  calendar: {badge: '✓', label: 'Calendar', tag: 'BOOKED', title: 'In the calendar', icon: '📅'},
  reminder: {badge: '✓', label: 'Reminder', tag: 'THE NIGHT BEFORE', title: 'A reminder', icon: '🔔'},
};
/** Which scene drives each card's animation. */
export const CARD_SCENE: Record<CardId, number> = {buyer: 2, ad: 3, chat: 4, form: 5, homes: 6, crm: 7, ai: 8, calendar: 9, reminder: 10};
