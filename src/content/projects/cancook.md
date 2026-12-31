---
title: "CanCook"
short: "CanCook"
tagline: "A Cooking Platform That Checks Your Pantry First"
kind: independent
order: 12
domain: "Web Platforms, Full Stack"
role: "Full Stack Developer, team of three"
summary: "You find a recipe, start cooking, and then notice you're missing half of it."
results:
  []
stack:
  - "TypeScript"
  - "NestJS"
  - "Next.js"
  - "React"
  - "PostgreSQL"
  - "TypeORM"
company: "Wright State University"
art: "tea"
group: "platforms"
---

## Problem
You find a recipe, start cooking, and then notice you're missing half of it. CanCook checks your pantry before you start.

## How It Was Built
There are four kinds of people on it: guests, registered cooks, grocery admins and system admins. Cooks keep a pantry, write recipes and follow them step by step with timers. Grocery admins run a store, with products, stock and a list of what's running low.

The pages are Next.js and React. Behind them is a NestJS API, with TypeORM and PostgreSQL. Every route checks your role before it answers.

## My Part
- Built the grocery side: the store page, and adding, editing and restocking products
- Built API features and database tables
- Gathered the requirements and wrote the first version of the spec
- Drew the use case, class and sequence diagrams

## Key Technical Details
- Role guards on the API, so a cook can't open an admin route
- A pantry check before cooking starts
- If one step of a stock change fails, all of it is undone
- Sign-in with JWT, password reset by one-time code, and a lock after too many wrong tries
