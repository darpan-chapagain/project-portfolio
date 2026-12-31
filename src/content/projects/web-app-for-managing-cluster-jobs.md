---
title: "Web App for Managing Cluster Jobs"
short: "Cluster job manager"
kind: independent
order: 15
domain: "Cloud, High Performance Computing"
role: "Developer"
summary: "Running work on a supercomputer usually means a terminal, a job script and the right commands."
results:
  []
stack:
  - "Python"
  - "Django"
  - "AWS"
  - "SLURM"
company: "Wright State University"
art: "laptop"
group: "games"
---

## Problem
Running work on a supercomputer usually means a terminal, a job script and the right commands. That keeps a lot of people out.

## How It Was Built
A Django app on AWS talks to Pitzer, a cluster at the Ohio Supercomputer Center. You look after your jobs from a web page, and the app deals with the cluster for you.

## Key Technical Details
- Django web app, hosted on AWS
- Controls jobs on the Pitzer cluster at the Ohio Supercomputer Center
- No command line needed
