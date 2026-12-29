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
export const VOICEOVER: string | null = null;
export const MUSIC = 'no-show-reel/music.mp3';
export const MUSIC_VOLUME = 0.12;

export type Caption = {from: number; to: number; text: string; hl: string};
export type Scene = {id: number; name: string; duration: number; captions: Caption[]};

export const SCENES: Scene[] = [
  {id: 1, name: "Paid invoice", duration: 5.23, captions: [
    {from: 0.12, to: 1.61, text: "We sold this system to", hl: "system"},
    {from: 1.61, to: 3.68, text: "an electrician for $5,000.", hl: "$5,000"},
    {from: 3.68, to: 4.17, text: "And it does", hl: "does"},
    {from: 4.17, to: 5.18, text: "one simple thing.", hl: "simple"},
  ]},
  {id: 2, name: "Route to empty house", duration: 3.74, captions: [
    {from: 0.12, to: 1.02, text: "It stops him from", hl: "stops"},
    {from: 1.02, to: 2.23, text: "driving to houses where", hl: "driving"},
    {from: 2.23, to: 3.64, text: "nobody opens the door.", hl: "nobody"},
  ]},
  {id: 3, name: "Doorbell: no one answered", duration: 1.9, captions: [
    {from: 0.12, to: 1.63, text: "The customer didn't cancel.", hl: "didn't"},
  ]},
  {id: 4, name: "Buried notification", duration: 1.9, captions: [
    {from: 0.12, to: 1.09, text: "They just forgot.", hl: "forgot"},
  ]},
  {id: 5, name: "Booking confirmation", duration: 6.56, captions: [
    {from: 0.12, to: 1.09, text: "It starts the second", hl: "starts"},
    {from: 1.09, to: 2.25, text: "a visit is booked.", hl: "booked"},
    {from: 2.25, to: 3.07, text: "A text and an email", hl: "text"},
    {from: 3.07, to: 4.16, text: "go out with the date,", hl: "date"},
    {from: 4.16, to: 5.39, text: "time, address, who's coming", hl: "address"},
    {from: 5.39, to: 6.51, text: "and how to prepare.", hl: "prepare"},
  ]},
  {id: 6, name: "Add to calendar", duration: 3.21, captions: [
    {from: 0.12, to: 0.97, text: "Plus one tap to add", hl: "one"},
    {from: 0.97, to: 2.09, text: "it to their calendar,", hl: "calendar"},
    {from: 2.09, to: 3.21, text: "or to reschedule.", hl: "reschedule"},
  ]},
  {id: 7, name: "24h reminder", duration: 4.38, captions: [
    {from: 0.12, to: 1.59, text: "24 hours before,", hl: "24"},
    {from: 1.59, to: 2.95, text: "a reminder asks them to", hl: "reminder"},
    {from: 2.95, to: 4.32, text: "reply C to confirm.", hl: "C"},
  ]},
  {id: 8, name: "CRM confirmed", duration: 4.54, captions: [
    {from: 0.12, to: 1.41, text: "The visit turns confirmed", hl: "confirmed"},
    {from: 1.41, to: 2.26, text: "in the CRM.", hl: "CRM"},
    {from: 2.26, to: 3.27, text: "Nobody on the team has", hl: "Nobody"},
    {from: 3.27, to: 4.49, text: "to pick up the phone.", hl: "phone"},
  ]},
  {id: 9, name: "Spotlight on the phone", duration: 2.73, captions: [
    {from: 0.12, to: 1.1, text: "Now here's the part", hl: "here's"},
    {from: 1.1, to: 2.68, text: "customers actually notice.", hl: "notice"},
  ]},
  {id: 10, name: "On the way", duration: 4.6, captions: [
    {from: 0.12, to: 1.12, text: "An hour before,", hl: "hour"},
    {from: 1.12, to: 2.31, text: "a text says the electrician", hl: "text"},
    {from: 2.31, to: 3.12, text: "is on the way,", hl: "way"},
    {from: 3.12, to: 3.63, text: "with a photo", hl: "photo"},
    {from: 3.63, to: 4.55, text: "of who's coming.", hl: "coming"},
  ]},
  {id: 11, name: "Reschedule + slot filled", duration: 6.64, captions: [
    {from: 0.12, to: 0.56, text: "And if they", hl: "they"},
    {from: 0.56, to: 1.44, text: "can't make it?", hl: "can't"},
    {from: 1.44, to: 2.55, text: "They just reply.", hl: "reply"},
    {from: 2.55, to: 3.82, text: "AI offers new times,", hl: "AI"},
    {from: 3.82, to: 4.58, text: "and the team gets", hl: "team"},
    {from: 4.58, to: 5.66, text: "notified early enough to", hl: "notified"},
    {from: 5.66, to: 6.55, text: "fill the slot.", hl: "fill"},
  ]},
  {id: 12, name: "Doors opened", duration: 5.94, captions: [
    {from: 0.12, to: 1.64, text: "Fewer empty driveways.", hl: "empty"},
    {from: 1.64, to: 2.95, text: "Fewer wasted trips.", hl: "wasted"},
    {from: 2.95, to: 4.46, text: "Because every owner already knows", hl: "owner"},
    {from: 4.46, to: 5.9, text: "what a no-show costs them.", hl: "no-show"},
  ]},
  {id: 13, name: "Other trades", duration: 4.08, captions: [
    {from: 0.12, to: 0.73, text: "The same build", hl: "build"},
    {from: 0.73, to: 1.75, text: "works for cleaners,", hl: "cleaners"},
    {from: 1.75, to: 2.82, text: "plumbers, pest control", hl: "plumbers"},
    {from: 2.82, to: 4.04, text: "and home inspectors.", hl: "inspectors"},
  ]},
  {id: 14, name: "Comment SALES", duration: 6.33, captions: [
    {from: 0.12, to: 1.19, text: "Want the list of 29", hl: "29"},
    {from: 1.19, to: 3.33, text: "automation systems you can sell?", hl: "automation"},
    {from: 3.33, to: 4.33, text: "Comment SALES.", hl: "SALES"},
  ]},
];
