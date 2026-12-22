// ============================================================================
// Real-estate reel: ALL scene durations and subtitle timings live in this file.
// Times are in SECONDS. Scenes play one after another in the order listed.
// Subtitle 'from'/'to' are relative to the START OF THEIR SCENE.
//
// To re-time for a new voiceover: put the audio in public/real-estate-reel/,
// set VOICEOVER to its file name, then set each scene's `duration` to how long
// its line runs in the audio, and nudge the subtitle times to match.
// ============================================================================

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

/** Audio file inside public/ (or null for a silent reel). */
export const VOICEOVER: string | null = 'real-estate-reel/voiceover.wav';

export type Sub = {from: number; to: number; text: string};
export type Scene = {id: number; name: string; duration: number; subs: Sub[]};

export const SCENES: Scene[] = [
  {id: 1, name: "Buyer messages at 2 AM", duration: 3.8, subs: [
    {from: 0.1, to: 0.87, text: "At 2 AM,"},
    {from: 0.87, to: 1.98, text: "someone wanted to buy"},
    {from: 1.98, to: 3.45, text: "Jessica's $600K listing."},
  ]},
  {id: 2, name: "Jessica asleep", duration: 2.67, subs: [
    {from: 0.1, to: 1.29, text: "Jessica was asleep."},
    {from: 1.29, to: 2.47, text: "Her phone was on silent."},
  ]},
  {id: 3, name: "Flashback: lost buyer", duration: 4.56, subs: [
    {from: 0.1, to: 0.82, text: "Last year,"},
    {from: 0.82, to: 1.91, text: "she would have lost them."},
    {from: 1.91, to: 2.57, text: "By morning,"},
    {from: 2.57, to: 3.39, text: "that buyer was already"},
    {from: 3.39, to: 4.53, text: "talking to another agent."},
  ]},
  {id: 4, name: "Instant reply", duration: 2.58, subs: [
    {from: 0.1, to: 0.82, text: "This time,"},
    {from: 0.82, to: 1.49, text: "the buyer got a"},
    {from: 1.49, to: 2.54, text: "reply in 8 seconds."},
  ]},
  {id: 5, name: "Workflow wakes up", duration: 2.67, subs: [
    {from: 0.1, to: 1.23, text: "Not from Jessica."},
    {from: 1.23, to: 1.93, text: "From a system she"},
    {from: 1.93, to: 2.63, text: "set up once."},
  ]},
  {id: 6, name: "Qualify", duration: 4.94, subs: [
    {from: 0.1, to: 1.6, text: "It asked three simple questions."},
    {from: 1.6, to: 2.58, text: "What's your budget?"},
    {from: 2.58, to: 3.87, text: "When do you want to move?"},
    {from: 3.87, to: 4.94, text: "Are you pre-approved?"},
  ]},
  {id: 7, name: "Serious buyer score", duration: 3.95, subs: [
    {from: 0.1, to: 1.16, text: "Because in under a minute,"},
    {from: 1.16, to: 2.0, text: "Jessica knows if this"},
    {from: 2.0, to: 2.97, text: "buyer is serious."},
    {from: 2.97, to: 3.95, text: "And this one was."},
  ]},
  {id: 8, name: "Match homes", duration: 3.98, subs: [
    {from: 0.1, to: 0.98, text: "So the system sent three"},
    {from: 0.98, to: 1.82, text: "more homes that matched"},
    {from: 1.82, to: 3.07, text: "exactly what they wanted."},
    {from: 3.07, to: 3.98, text: "They loved two."},
  ]},
  {id: 9, name: "Book showing", duration: 3.23, subs: [
    {from: 0.1, to: 0.87, text: "And it booked a showing"},
    {from: 0.87, to: 2.28, text: "straight into Jessica's calendar."},
    {from: 2.28, to: 3.23, text: "Saturday at 10."},
  ]},
  {id: 10, name: "Notify Jessica", duration: 5.3, subs: [
    {from: 0.1, to: 0.94, text: "At 7 AM,"},
    {from: 0.94, to: 2.57, text: "Jessica woke up to one message."},
    {from: 2.57, to: 4.28, text: "New buyer. Pre-approved."},
    {from: 4.28, to: 5.1, text: "Showing booked."},
  ]},
  {id: 11, name: "Reminder", duration: 3.57, subs: [
    {from: 0.1, to: 1.22, text: "The night before the showing,"},
    {from: 1.22, to: 2.47, text: "the buyer got a reminder,"},
    {from: 2.47, to: 3.57, text: "so nobody forgot."},
  ]},
  {id: 12, name: "Follow-up", duration: 3.08, subs: [
    {from: 0.1, to: 1.92, text: "That evening, a follow-up went out."},
    {from: 1.92, to: 3.08, text: "Which one felt like home?"},
  ]},
  {id: 13, name: "Nurture", duration: 4.34, subs: [
    {from: 0.1, to: 1.09, text: "Not ready yet?"},
    {from: 1.09, to: 1.85, text: "Every week,"},
    {from: 1.85, to: 3.31, text: "the system sends them new listings,"},
    {from: 3.31, to: 4.34, text: "until the day they are."},
  ]},
  {id: 14, name: "Full dashboard", duration: 5.55, subs: [
    {from: 0.1, to: 0.9, text: "So how many buyers"},
    {from: 0.9, to: 2.4, text: "was Jessica losing before?"},
    {from: 2.4, to: 3.57, text: "She still doesn't know."},
    {from: 3.57, to: 4.36, text: "She just knows she's"},
    {from: 4.36, to: 5.51, text: "not losing them anymore."},
  ]},
  {id: 15, name: "DM HOME", duration: 4.17, subs: [
    {from: 0.1, to: 1.38, text: "Want this for your business?"},
    {from: 1.38, to: 2.17, text: "DM HOME."},
  ]},
];
