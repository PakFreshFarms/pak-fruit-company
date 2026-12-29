// ============================================================================
// No-Show reel: ALL scene durations and caption timings live in this file.
// Times are in SECONDS. Scenes play one after another in the order listed.
// Caption from/to are relative to the START OF THEIR SCENE; `hl` = the one
// word shown in yellow. Re-time automatically to a voice file with:
//   npm run sync:no-show        (reads audio/no-show-voice.mp3)
// ============================================================================

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

/** Voiceover inside public/ (null = render without voice). */
export const VOICEOVER: string | null = 'no-show-reel/voice.mp3';
export const MUSIC = 'no-show-reel/music.mp3';
export const MUSIC_VOLUME = 0.12;

export type Caption = {from: number; to: number; text: string; hl: string};
export type Scene = {id: number; name: string; duration: number; captions: Caption[]};

export const SCENES: Scene[] = [
  {id: 1, name: "Paid invoice", duration: 5.56, captions: [
    {from: 0, to: 1.46, text: "We sold this system to", hl: "system"},
    {from: 1.46, to: 3.19, text: "an electrician for $5,000.", hl: "$5,000"},
    {from: 3.19, to: 3.92, text: "And it does", hl: "does"},
    {from: 3.92, to: 5.35, text: "one simple thing.", hl: "simple"},
  ]},
  {id: 2, name: "Route to empty house", duration: 4.22, captions: [
    {from: 0.12, to: 1.11, text: "It stops him from", hl: "stops"},
    {from: 1.11, to: 2.44, text: "driving to houses where", hl: "driving"},
    {from: 2.44, to: 4.01, text: "nobody opens the door.", hl: "nobody"},
  ]},
  {id: 3, name: "Doorbell: no one answered", duration: 1.87, captions: [
    {from: 0.12, to: 1.69, text: "The customer didn't cancel.", hl: "didn't"},
  ]},
  {id: 4, name: "Buried notification", duration: 1.44, captions: [
    {from: 0.12, to: 1.25, text: "They just forgot.", hl: "forgot"},
  ]},
  {id: 5, name: "Booking confirmation", duration: 7.6, captions: [
    {from: 0.12, to: 1.25, text: "It starts the second", hl: "starts"},
    {from: 1.25, to: 2.26, text: "a visit is booked.", hl: "booked"},
    {from: 2.26, to: 3.33, text: "A text and an email", hl: "text"},
    {from: 3.33, to: 4.51, text: "go out with the date,", hl: "date"},
    {from: 4.51, to: 6.03, text: "time, address, who's coming", hl: "address"},
    {from: 6.03, to: 7.4, text: "and how to prepare.", hl: "prepare"},
  ]},
  {id: 6, name: "Add to calendar", duration: 3.65, captions: [
    {from: 0.12, to: 1.13, text: "Plus one tap to add", hl: "one"},
    {from: 1.13, to: 2.25, text: "it to their calendar,", hl: "calendar"},
    {from: 2.25, to: 3.46, text: "or to reschedule.", hl: "reschedule"},
  ]},
  {id: 7, name: "24h reminder", duration: 4.75, captions: [
    {from: 0.12, to: 1.26, text: "24 hours before,", hl: "24"},
    {from: 1.26, to: 2.9, text: "a reminder asks them to", hl: "reminder"},
    {from: 2.9, to: 4.56, text: "reply C to confirm.", hl: "C"},
  ]},
  {id: 8, name: "CRM confirmed", duration: 5.44, captions: [
    {from: 0.12, to: 1.65, text: "The visit turns confirmed", hl: "confirmed"},
    {from: 1.65, to: 2.32, text: "in the CRM.", hl: "CRM"},
    {from: 2.32, to: 3.66, text: "Nobody on the team has", hl: "Nobody"},
    {from: 3.66, to: 5.25, text: "to pick up the phone.", hl: "phone"},
  ]},
  {id: 9, name: "Spotlight on the phone", duration: 3.11, captions: [
    {from: 0.12, to: 1.17, text: "Now here's the part", hl: "here's"},
    {from: 1.17, to: 2.9, text: "customers actually notice.", hl: "notice"},
  ]},
  {id: 10, name: "On the way", duration: 5.42, captions: [
    {from: 0.12, to: 0.98, text: "An hour before,", hl: "hour"},
    {from: 0.98, to: 2.53, text: "a text says the electrician", hl: "text"},
    {from: 2.53, to: 3.33, text: "is on the way,", hl: "way"},
    {from: 3.33, to: 4.02, text: "with a photo", hl: "photo"},
    {from: 4.02, to: 5.24, text: "of who's coming.", hl: "coming"},
  ]},
  {id: 11, name: "Reschedule + slot filled", duration: 7.36, captions: [
    {from: 0.12, to: 0.76, text: "And if they", hl: "they"},
    {from: 0.76, to: 1.58, text: "can't make it?", hl: "can't"},
    {from: 1.58, to: 2.51, text: "They just reply.", hl: "reply"},
    {from: 2.51, to: 3.67, text: "AI offers new times,", hl: "AI"},
    {from: 3.67, to: 4.66, text: "and the team gets", hl: "team"},
    {from: 4.66, to: 6.06, text: "notified early enough to", hl: "notified"},
    {from: 6.06, to: 7.18, text: "fill the slot.", hl: "fill"},
  ]},
  {id: 12, name: "Doors opened", duration: 6.6, captions: [
    {from: 0.12, to: 1.44, text: "Fewer empty driveways.", hl: "empty"},
    {from: 1.44, to: 2.58, text: "Fewer wasted trips.", hl: "wasted"},
    {from: 2.58, to: 4.56, text: "Because every owner already knows", hl: "owner"},
    {from: 4.56, to: 6.42, text: "what a no-show costs them.", hl: "no-show"},
  ]},
  {id: 13, name: "Other trades", duration: 4.91, captions: [
    {from: 0.12, to: 0.92, text: "The same build", hl: "build"},
    {from: 0.92, to: 2.01, text: "works for cleaners,", hl: "cleaners"},
    {from: 2.01, to: 3.26, text: "plumbers, pest control", hl: "plumbers"},
    {from: 3.26, to: 4.71, text: "and home inspectors.", hl: "inspectors"},
  ]},
  {id: 14, name: "Comment SALES", duration: 6.79, captions: [
    {from: 0.12, to: 1.3, text: "Want the list of 29", hl: "29"},
    {from: 1.3, to: 3.28, text: "automation systems you can sell?", hl: "automation"},
    {from: 3.28, to: 4.44, text: "Comment SALES.", hl: "SALES"},
  ]},
];
