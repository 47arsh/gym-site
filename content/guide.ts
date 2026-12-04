/**
 * Content for the free PDF workout guide and the page section that promotes it.
 * Keep training advice general and conservative. No diet, calorie or supplement
 * recommendations belong in this guide.
 */

export type GuideExercise = {
  name: string;
  sets: string;
  note?: string;
};

export type GuideDay = {
  letter: "A" | "B" | "C";
  title: string;
  exercises: GuideExercise[];
};

export const guideContent = {
  eyebrow: "A beginner strength guide",
  intro:
    "Three full-body sessions a week is enough to build a base. Keep the sessions simple, leave a little in the tank, and let good form lead the way.",
  planIntro:
    "Train on non-consecutive days — for example Monday, Wednesday and Friday. Each session should take around 45 minutes.",
  progressionIntro:
    "You do not need to add weight every week. Repeat a weight until every set feels controlled, then make the smallest jump you can.",
  trackerIntro:
    "Print this page or keep it on your phone. Tick each session and write down the weight you used so next week has a starting point.",
  beforeYouStart: [
    "Warm up for 5-10 minutes before every session: easy cardio, then a few light sets of the first exercise.",
    "Learn each movement with light weight first. A coach or an experienced friend should check your form before you load it up.",
    "Keep at least one rest day between sessions. Muscle adapts while you recover, not while you train.",
    "Stop if you feel sharp or unusual pain. Discomfort from effort is normal; pain is not.",
    "If you have a health condition, are pregnant, or have not exercised in a long time, check with a doctor before starting.",
  ],
  days: [
    {
      letter: "A",
      title: "Squat, press, row",
      exercises: [
        { name: "Goblet squat", sets: "3 x 10" },
        { name: "Dumbbell bench press", sets: "3 x 10" },
        { name: "Seated cable row", sets: "3 x 12" },
        { name: "Plank", sets: "3 x 20-30 sec" },
      ],
    },
    {
      letter: "B",
      title: "Hinge, pull, press",
      exercises: [
        { name: "Romanian deadlift", sets: "3 x 10" },
        { name: "Lat pulldown", sets: "3 x 12" },
        { name: "Dumbbell shoulder press", sets: "3 x 10" },
        { name: "Dead bug", sets: "3 x 8 per side" },
      ],
    },
    {
      letter: "C",
      title: "Legs, push, carry",
      exercises: [
        { name: "Leg press", sets: "3 x 12" },
        { name: "Incline push-up", sets: "3 x 8-12" },
        { name: "One-arm dumbbell row", sets: "3 x 10 per side" },
        { name: "Farmer carry", sets: "3 x 30 m" },
      ],
    },
  ] satisfies GuideDay[],
  progression: [
    "Add a little weight only when you complete every set and rep with good form.",
    "If form breaks down, stay at the same weight and own it for another session.",
    "Rest 60-90 seconds between sets, and take a full rest day between training days.",
    "Run the same three sessions for four weeks. Simple repetition is the point.",
  ],
  trackerWeeks: ["Week 1", "Week 2", "Week 3", "Week 4"],
  disclaimer:
    "This guide is general information, not medical advice. Stop if you feel pain and speak to a qualified professional about your own situation.",
};

export const guideHighlights = [
  "A 3-day beginner full-body plan",
  "Warm-up, rest and progression notes",
  "A blank 4-week tracking sheet",
];
