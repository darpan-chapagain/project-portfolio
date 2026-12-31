---
title: "Football Goal and Pass Prediction"
short: "Football models"
tagline: "How Good Was That Chance?"
kind: independent
order: 10
domain: "Machine Learning, Sports Data"
role: "Team Lead, team of three"
summary: "Some shots are far better chances than others, and a scoreline shows none of that."
results:
  - "Test AUC of 0.80 for goals and 0.89 for passes, where 0.5 is a coin flip"
  - "99,746 shots, with whole matches held back for the test"
stack:
  - "Python"
  - "PyTorch"
company: "Wright State University"
art: "star"
group: "ai"
---

## Problem
Some shots are far better chances than others, and a scoreline shows none of that. We wanted a model that puts a number on every shot and every pass.

## How It Was Built
The data comes from StatsBomb, with 99,746 shots in it. We trained two kinds of neural network. An MLP takes a fixed list of facts. Deep Sets is made for things that have no fixed order, like a group of players.

The part I care about most is the test. Shots from one match look alike. If a match lands in both training and testing, the score lies. So every match sits on one side only, and the models never saw a game they were tested on.

## My Part
- Led the team of three
- Built the data loading, the split by match and the evaluation
- Built the MLP and the Deep Sets model

## Results
- Test AUC of 0.80 for goals and 0.89 for passes, where 0.5 is a coin flip
- 99,746 shots, with whole matches held back for the test
