---
title: "High Performance Route Optimization (Traveling Salesman Problem)"
short: "Route search on clusters and AWS"
kind: independent
order: 14
domain: "Algorithms, High Performance Computing"
role: "Developer"
summary: "Solving the Traveling Salesman Problem for large, real world location datasets is computationally expensive on a single machine, since the search space grows factorially with the number of points."
results:
  []
stack:
  - "Python"
  - "SLURM"
  - "AWS EC2"
  - "HPC"
art: "route"
group: "games"
---

## Problem
Solving the Traveling Salesman Problem for large, real world location datasets is computationally expensive on a single machine, since the search space grows factorially with the number of points.

## How It Was Built
The distance matrix between all location pairs is generated using the Haversine formula (great circle distance), then the optimization search is parallelized across an HPC cluster using SLURM for job scheduling, splitting the search space across compute nodes. It ran in three places at once: a Wright State cluster, the Pitzer cluster at the Ohio Supercomputer Center, and AWS EC2. That made it possible to compare speed and cost between a cluster and the cloud on the same problem.

## Key Technical Details
- Haversine formula based distance matrix generation for geographic coordinates
- Parallel search execution across an HPC cluster via SLURM job scheduling
- One search on two clusters and AWS EC2 at the same time
- Speed and cost compared between the clusters and the cloud
