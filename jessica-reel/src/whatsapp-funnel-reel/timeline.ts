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
export const VOICEOVER: string | null = null;
export const MUSIC = 'whatsapp-funnel-reel/music.mp3';
export const MUSIC_VOLUME = 0.07;

export type Focus = 'map' | 'buyer' | 'ad' | 'chat' | 'form' | 'homes' | 'crm' | 'ai' | 'calendar' | 'reminder' | 'cta';
export type CamKey = {at: number; focus: Focus; zoom: number; dur: number; ease: 'overshoot' | 'smooth' | 'cut'};
export type Caption = {from: number; to: number; text: string; hl: string};
export type Scene = {id: number; name: string; duration: number; camera: CamKey[]; captions: Caption[]};

export const SCENES: Scene[] = [
  {id: 1, name: "Full map", duration: 6.67,
    camera: [{at: 0, focus: 'map', zoom: 0.385, dur: 0, ease: 'cut'}, {at: 0.86, focus: 'buyer', zoom: 0.6, dur: 0.14, ease: 'smooth'}],
    captions: [
      {from: 0.12, to: 1.1, text: "This is the WhatsApp", hl: "WhatsApp"},
      {from: 1.1, to: 2.03, text: "funnel we build for", hl: "funnel"},
      {from: 2.03, to: 3.3, text: "real estate agents.", hl: "agents"},
      {from: 3.3, to: 4.16, text: "Six steps, and the", hl: "Six"},
      {from: 4.16, to: 5.12, text: "agent doesn't lift a", hl: "doesn't"},
      {from: 5.12, to: 6.57, text: "finger until the viewing.", hl: "finger"},
    ]},
  {id: 2, name: "Meet Emma", duration: 3.01,
    camera: [{at: 0, focus: 'buyer', zoom: 1.45, dur: 0.22, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 1.01, text: "Meet Emma.", hl: "Emma"},
      {from: 1.01, to: 1.81, text: "She wants a 3-bed", hl: "3-bed"},
      {from: 1.81, to: 2.96, text: "home near the lake.", hl: "lake"},
    ]},
  {id: 3, name: "Step 1 \u00b7 Ad", duration: 3.67,
    camera: [{at: 0, focus: 'ad', zoom: 1.45, dur: 0.25, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 1.03, text: "Step one.", hl: "one"},
      {from: 1.03, to: 1.69, text: "She sees an ad", hl: "ad"},
      {from: 1.69, to: 2.58, text: "with three homes in", hl: "three"},
      {from: 2.58, to: 3.58, text: "her price range.", hl: "price"},
    ]},
  {id: 4, name: "Step 2 \u00b7 Chat", duration: 3.78,
    camera: [{at: 0, focus: 'ad', zoom: 1.45, dur: 0, ease: 'cut'}, {at: 0.22, focus: 'chat', zoom: 1.45, dur: 0.25, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 1.05, text: "Step two.", hl: "two"},
      {from: 1.05, to: 2.39, text: "One tap, and WhatsApp opens", hl: "WhatsApp"},
      {from: 2.39, to: 3.74, text: "with the agent's chat.", hl: "chat"},
    ]},
  {id: 5, name: "Step 3 \u00b7 Short form", duration: 6.74,
    camera: [{at: 0, focus: 'form', zoom: 1.45, dur: 0.16, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 1.06, text: "Step three.", hl: "three"},
      {from: 1.06, to: 1.93, text: "A short form right", hl: "form"},
      {from: 1.93, to: 3.05, text: "inside that chat.", hl: "chat"},
      {from: 3.05, to: 3.56, text: "Where does she", hl: "Where"},
      {from: 3.56, to: 4.36, text: "want to live?", hl: "live"},
      {from: 4.36, to: 5.42, text: "What can she spend?", hl: "spend"},
      {from: 5.42, to: 5.94, text: "When does she", hl: "When"},
      {from: 5.94, to: 6.7, text: "want to move?", hl: "move"},
    ]},
  {id: 6, name: "Step 4 \u00b7 Matching homes", duration: 4.61,
    camera: [{at: 0, focus: 'homes', zoom: 1.45, dur: 0.22, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 1.07, text: "Step four.", hl: "four"},
      {from: 1.07, to: 2.3, text: "In seconds, the chat sends", hl: "chat"},
      {from: 2.3, to: 3.57, text: "three homes that fit.", hl: "three"},
      {from: 3.57, to: 4.61, text: "She hearts one.", hl: "one"},
    ]},
  {id: 7, name: "Step 5 \u00b7 CRM", duration: 5.9,
    camera: [{at: 0, focus: 'crm', zoom: 1.45, dur: 0.18, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 1.1, text: "Step five.", hl: "five"},
      {from: 1.1, to: 2.38, text: "Everything she answered is", hl: "Everything"},
      {from: 2.38, to: 3.41, text: "saved in the CRM,", hl: "CRM"},
      {from: 3.41, to: 4.51, text: "so the agent knows her", hl: "knows"},
      {from: 4.51, to: 5.85, text: "before they ever talk.", hl: "before"},
    ]},
  {id: 8, name: "Step 6 \u00b7 AI reply", duration: 4.96,
    camera: [{at: 0, focus: 'ai', zoom: 1.45, dur: 0.2, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 1.03, text: "Step six.", hl: "six"},
      {from: 1.03, to: 1.97, text: "An AI reply asks if", hl: "AI"},
      {from: 1.97, to: 3.4, text: "her mortgage is approved,", hl: "mortgage"},
      {from: 3.4, to: 4.96, text: "then offers viewing times.", hl: "viewing"},
    ]},
  {id: 9, name: "Calendar", duration: 3.59,
    camera: [{at: 0, focus: 'ai', zoom: 1.45, dur: 0, ease: 'cut'}, {at: 0.32, focus: 'calendar', zoom: 1.45, dur: 0.28, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 1.52, text: "She picks Thursday at ten.", hl: "Thursday"},
      {from: 1.52, to: 2.39, text: "It lands straight in", hl: "straight"},
      {from: 2.39, to: 3.54, text: "the agent's calendar.", hl: "calendar"},
    ]},
  {id: 10, name: "Reminder", duration: 3.79,
    camera: [{at: 0, focus: 'reminder', zoom: 1.45, dur: 0.25, ease: 'overshoot'}],
    captions: [
      {from: 0.12, to: 1.19, text: "And the night before,", hl: "before"},
      {from: 1.19, to: 2.38, text: "she gets a reminder,", hl: "reminder"},
      {from: 2.38, to: 3.79, text: "so she actually shows up.", hl: "shows"},
    ]},
  {id: 11, name: "Pull back", duration: 4.76,
    camera: [{at: 0, focus: 'map', zoom: 0.385, dur: 0.3, ease: 'smooth'}],
    captions: [
      {from: 0.12, to: 0.66, text: "So when the", hl: "when"},
      {from: 0.66, to: 1.69, text: "agent meets Emma,", hl: "Emma"},
      {from: 1.69, to: 2.94, text: "he already knows her area,", hl: "knows"},
      {from: 2.94, to: 3.77, text: "her budget and the", hl: "budget"},
      {from: 3.77, to: 4.71, text: "home she loves.", hl: "loves"},
    ]},
  {id: 12, name: "CTA", duration: 5.93,
    camera: [{at: 0, focus: 'cta', zoom: 1.3, dur: 0, ease: 'cut'}],
    captions: [
      {from: 0.12, to: 1.7, text: "Want the full WhatsApp funnel?", hl: "WhatsApp"},
      {from: 1.7, to: 2.71, text: "Comment FUNNEL and we'll", hl: "FUNNEL"},
      {from: 2.71, to: 3.89, text: "send you the playbook.", hl: "playbook"},
    ]},
];
