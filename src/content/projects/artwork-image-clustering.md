---
title: "Artwork Image Clustering"
short: "Sorting paintings"
tagline: "Sorting Paintings Without Labels"
kind: independent
order: 18
domain: "Data Science, Computer Vision"
role: "Class project, Wright State"
summary: "Can a computer group paintings by how they look, if nobody tells it what's in them?"
results:
  - "VGG-16 scored 0.124 and the art network 0.061, on a scale where 1 is a perfect split"
  - "Both scores are low. The groups overlap, and I said so in the report"
stack:
  - "Python"
  - "Orange"
  - "VGG-16"
  - "K-means"
company: "Wright State University"
art: "peaks"
group: "ai"
---

## Problem
Can a computer group paintings by how they look, if nobody tells it what's in them?

## How It Was Built
I took 100 images from WikiArt, turned each one into numbers with a pretrained network, and grouped them with K-means. I did it with two networks. VGG-16 is a general one. The other, Painters, is made for art.

You'd expect the art one to win. It didn't. The best split was also the simplest, with only two groups. One of them held a harbour full of ships and a portrait of someone with a violin. To us they have nothing in common. To the computer, both were warm and brown.

## Results
- VGG-16 scored 0.124 and the art network 0.061, on a scale where 1 is a perfect split
- Both scores are low. The groups overlap, and I said so in the report
