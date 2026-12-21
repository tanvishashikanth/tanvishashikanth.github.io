---
title: "Waving at My Laptop: Ultrasonic Hand Gestures with Arduino & Random Forests"
date: 2026-12-21T12:00:00
summary: "A small desk build—no camera, no batteries, just sound waves and a few hundred rows of CSV."
tags: ["arduino", "ml", "project"]
---

I finished a project I've been working on for a few days: using an Arduino UNO R4 Minima and an HC-SR04 ultrasonic sensor to control volume and media playback on my laptop. It now skips tracks on YouTube, nudges system volume up and down, and mostly behaves.

The most surprising part wasn't the ML. It was realizing that the model wasn't holding me back—my timing was.

## The Setup

- **Board:** Arduino UNO R4 Minima
- **Sensor:** HC-SR04 (VCC → 5V, GND → GND, TRIG → pin 9, ECHO → pin 10)
- **Bridge:** USB serial at 115200 baud, distances clamped to 60 cm
- **Laptop side:** Python + scikit-learn + pyautogui

## Round 1: Better Features, Same Wall

At first, I recorded clips with a manual trigger (`gestures.csv`). Cleaning glitches (< 2 cm → 60 cm, 3-point median) and adding hand-presence features in `train2.py` helped a bit, but accuracy topped out around 0.893 (depth-4 tree) and 0.91 (Random Forest).

Looking at the confusion matrix, pull and push kept swapping. A gesture that started late looked like a different motion inside a fixed window.

## Round 2: Trigger on Arrival

In `record2.py`, I changed the script to wait quietly until my hand actually entered the beam (< 45 cm for two readings in a row), keep a few pre-trigger frames, and save to `gestures2.csv`.

Same sensor. Same feature family. Bigger jump:

- Decision tree (depth 4): **0.937** (zero pull ↔ push errors)
- Random Forest: **0.961**

## Making It Live

`live.py` trains a `RandomForestClassifier(100, max_depth=4)` on `gestures2.csv`, watches for a hand, predicts with confidence, and—when `ACT = True`—maps gestures via `pyautogui`:

- push → volumeup
- pull → volumedown
- swipe → nexttrack
- hold → playpause

Then `wait_clear()` waits for the beam to clear before re-arming.

In real use, hold still liked to pause things when my hand drifted, and fast angles still fooled the cone. Testing with `ACT = False`, tightening confidence, and adding targeted samples got it to a place where I actually trust it on my desk.

## My experience

It was a really cool project to do and I felt really excited when it finally worked after many tweaks. It was important to me to understand what I'm doing as much as following instructions, so it was fun to know more about the tools I am using and what more they can do. I'm still keen to figure out how I can make this flawless and have 100 percent accuracy, and hence will continue tweaking. Excited to build more!
