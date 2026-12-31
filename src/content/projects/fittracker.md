---
title: "FitTracker"
short: "FitTracker"
tagline: "A Fitness App That Keeps Your Data on Your Phone"
kind: independent
order: 9
domain: "Mobile, Health and Fitness"
role: "Solo Developer (personal project)"
summary: "Most fitness apps send what you eat and how you train to a server."
results:
  - "I use it myself, on my own phone"
  - "No server, so no hosting bill"
  - "What you log stays on your phone"
stack:
  - "TypeScript"
  - "React"
  - "Capacitor"
  - "Dexie"
  - "Kotlin"
company: "Personal project"
art: "dumbbell"
group: "ai"
featured: true
---

## Problem
Most fitness apps send what you eat and how you train to a server. That means a monthly bill for whoever runs it, a privacy question for you, and an app that stops working when the signal does.

## Constraints
- No server and no hosting bill
- Everything you log stays on the phone
- Nutrition numbers have to be right, so no model is allowed to make them up

## How It Was Built
The first version was a native Android app in Kotlin and Jetpack Compose. I rebuilt it in TypeScript and React. Dexie keeps everything in a database on the phone, and Capacitor turns it into an Android app, with some Kotlin where the phone needs it.

Every calorie comes from Open Food Facts, a food database that the app checks and keeps a local copy of. Daily targets use the Müller formula, which looks at lean and fat mass instead of only height and weight, and they change with your goal.

## Still in Development
- Logging a meal in plain words, like "chicken and rice for lunch", with a small Gemma model that runs on the phone. It will only read the sentence. The numbers will still come from the database.
- The workout progression engine and the weekly meal planner
- Reminders and a paid tier

## Results
- I use it myself, on my own phone
- No server, so no hosting bill
- What you log stays on your phone
