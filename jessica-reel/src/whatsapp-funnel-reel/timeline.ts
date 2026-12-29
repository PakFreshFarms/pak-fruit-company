// ============================================================================
// WhatsApp funnel reel: ALL scene durations, camera keyframes and caption timings
// live in this file. Times are in SECONDS; scenes play one after another.
// Captions: from/to are relative to the START OF THEIR SCENE; `hl` = the word in green.
// Camera keyframes: `at` and `dur` are FRACTIONS of the scene (0..1), so they stay in
// place when a scene is re-timed. `focus` names a card on the map (or 'map' / 'cta'),
// `zoom` is the camera zoom, `ease` is 'overshoot' | 'smooth' | 'cut'.
// Re-time everything to a voice file with:  npm run sync:whatsapp
// ============================================================================

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

/** Voiceover inside public/ (null = render without voice). */
export const VOICEOVER: string | null = 'whatsapp-funnel-reel/voice.mp3';
export const MUSIC = 'whatsapp-funnel-reel/music.mp3';
export const MUSIC_VOLUME = 0.07;

export type Focus = 'map' | 'buyer' | 'ad' | 'chat' | 'form' | 'homes' | 'crm' | 'ai' | 'calendar' | 'reminder' | 'cta';
export type CamKey = {at: number; focus: Focus; zoom: number; dur: number; ease: 'overshoot' | 'smooth' | 'cut'};
export type Caption = {from: number; to: number; text: string; hl: string};
export type Scene = {id: number; name: string; duration: number; camera: CamKey[]; captions: Caption[]};

export const SCENES: Scene[] = [
  {id: 1, name: "Full map", duration: 7.63,
    camera: [{at: 0, focus: 'map', zoom: 0.385, dur: 0, ease: 'cut'}, {at: 0.86, focus: 'buyer', zoom: 0.6, dur: 0.14, ease: 'smooth'}],
    captions: [
      {from: 0, to: 1.18, text: "This is the WhatsApp", hl: "WhatsApp"},
      {from: 1.18, to: 2.3, text: "funnel we build for", hl: "funnel"},
      {from: 2.3, to: 3.42, text: "real estate agents.", hl: "agents"},
      {from: 3.42, to: 4.48, text: "Six steps, and the", hl: "Six"},
      {from: 4.48, to: 5.66, text: "agent doesn't lift a", hl: "doesn't"},
      {from: 5.66, to: 7.43, text: "finger until the viewing.", hl: "finger"},
    ]},
  {id: 2, name: "Meet Emma", duration: 3.13,
    camera: [{at: 0, focus: 'buyer', zoom: 1.45, dur: 0.22, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 0.67, text: "Meet Emma.", hl: "Emma"},
      {from: 0.67, to: 1.6, text: "She wants a 3-bed", hl: "3-bed"},
      {from: 1.6, to: 2.95, text: "home near the lake.", hl: "lake"},
    ]},
  {id: 3, name: "Step 1 · Ad", duration: 4.04,
    camera: [{at: 0, focus: 'ad', zoom: 1.45, dur: 0.25, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 0.65, text: "Step one.", hl: "one"},
      {from: 0.65, to: 1.48, text: "She sees an ad", hl: "ad"},
      {from: 1.48, to: 2.6, text: "with three homes in", hl: "three"},
      {from: 2.6, to: 3.84, text: "her price range.", hl: "price"},
    ]},
  {id: 4, name: "Step 2 · Chat", duration: 3.89,
    camera: [{at: 0, focus: 'ad', zoom: 1.45, dur: 0, ease: 'cut'}, {at: 0.22, focus: 'chat', zoom: 1.45, dur: 0.25, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 0.63, text: "Step two.", hl: "two"},
      {from: 0.63, to: 2.15, text: "One tap, and WhatsApp opens", hl: "WhatsApp"},
      {from: 2.15, to: 3.7, text: "with the agent's chat.", hl: "chat"},
    ]},
  {id: 5, name: "Step 3 · Short form", duration: 7.23,
    camera: [{at: 0, focus: 'form', zoom: 1.45, dur: 0.16, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 0.74, text: "Step three.", hl: "three"},
      {from: 0.74, to: 1.75, text: "A short form right", hl: "form"},
      {from: 1.75, to: 2.7, text: "inside that chat.", hl: "chat"},
      {from: 2.7, to: 3.49, text: "Where does she", hl: "Where"},
      {from: 3.49, to: 4.22, text: "want to live?", hl: "live"},
      {from: 4.22, to: 5.28, text: "What can she spend?", hl: "spend"},
      {from: 5.28, to: 6.01, text: "When does she", hl: "When"},
      {from: 6.01, to: 7.04, text: "want to move?", hl: "move"},
    ]},
  {id: 6, name: "Step 4 · Matching homes", duration: 4.81,
    camera: [{at: 0, focus: 'homes', zoom: 1.45, dur: 0.22, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 0.7, text: "Step four.", hl: "four"},
      {from: 0.7, to: 2.21, text: "In seconds, the chat sends", hl: "chat"},
      {from: 2.21, to: 3.43, text: "three homes that fit.", hl: "three"},
      {from: 3.43, to: 4.61, text: "She hearts one.", hl: "one"},
    ]},
  {id: 7, name: "Step 5 · CRM", duration: 6.85,
    camera: [{at: 0, focus: 'crm', zoom: 1.45, dur: 0.18, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 0.76, text: "Step five.", hl: "five"},
      {from: 0.76, to: 2.43, text: "Everything she answered is", hl: "Everything"},
      {from: 2.43, to: 3.53, text: "saved in the CRM,", hl: "CRM"},
      {from: 3.53, to: 4.94, text: "so the agent knows her", hl: "knows"},
      {from: 4.94, to: 6.65, text: "before they ever talk.", hl: "before"},
    ]},
  {id: 8, name: "Step 6 · AI reply", duration: 5.54,
    camera: [{at: 0, focus: 'ai', zoom: 1.45, dur: 0.2, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 0.68, text: "Step six.", hl: "six"},
      {from: 0.68, to: 1.87, text: "An AI reply asks if", hl: "AI"},
      {from: 1.87, to: 3.42, text: "her mortgage is approved,", hl: "mortgage"},
      {from: 3.42, to: 5.35, text: "then offers viewing times.", hl: "viewing"},
    ]},
  {id: 9, name: "Calendar", duration: 4.07,
    camera: [{at: 0, focus: 'ai', zoom: 1.45, dur: 0, ease: 'cut'}, {at: 0.32, focus: 'calendar', zoom: 1.45, dur: 0.28, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 1.46, text: "She picks Thursday at ten.", hl: "Thursday"},
      {from: 1.46, to: 2.5, text: "It lands straight in", hl: "straight"},
      {from: 2.5, to: 3.88, text: "the agent's calendar.", hl: "calendar"},
    ]},
  {id: 10, name: "Reminder", duration: 3.94,
    camera: [{at: 0, focus: 'reminder', zoom: 1.45, dur: 0.25, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 1.18, text: "And the night before,", hl: "before"},
      {from: 1.18, to: 2.19, text: "she gets a reminder,", hl: "reminder"},
      {from: 2.19, to: 3.75, text: "so she actually shows up.", hl: "shows"},
    ]},
  {id: 11, name: "Pull back", duration: 5.49,
    camera: [{at: 0, focus: 'map', zoom: 0.385, dur: 0.3, ease: 'smooth'}],
    captions: [
      {from: 0.12, to: 0.73, text: "So when the", hl: "when"},
      {from: 0.73, to: 1.68, text: "agent meets Emma,", hl: "Emma"},
      {from: 1.68, to: 3.14, text: "he already knows her area,", hl: "knows"},
      {from: 3.14, to: 4.14, text: "her budget and the", hl: "budget"},
      {from: 4.14, to: 5.28, text: "home she loves.", hl: "loves"},
    ]},
  {id: 12, name: "CTA", duration: 6.26,
    camera: [{at: 0, focus: 'cta', zoom: 1.3, dur: 0, ease: 'cut'}],
    captions: [
      {from: 0.12, to: 1.5, text: "Want the full WhatsApp funnel?", hl: "WhatsApp"},
      {from: 1.5, to: 2.6, text: "Comment FUNNEL and we'll", hl: "FUNNEL"},
      {from: 2.6, to: 3.91, text: "send you the playbook.", hl: "playbook"},
    ]},
];
