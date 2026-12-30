---
title: 'How to Enable Sequential Playback in Voice Rep Counter'
description: 'Find the Play Sequentially checkbox, play all workout sessions or a single group, and fix common playback issues on iPhone and Android.'
slug: 'how-to-enable-sequential-playback'
locale: 'en'
date: '2026-12-16'
category: 'Guides'
tags: ['sequential playback', 'play workout sessions in order', 'grouped workout sessions', 'Play Sequentially', 'voice rep counter', 'workout routine timer']
author: 'Voice Rep Counter'
heroImage: '/assets/blog/voice-rep-counter-play-sequentially-voice.webp'
draft: false
translationKey: 'enable-sequential-playback'
related:
  - 'voice-counter-app-for-workouts'
  - 'workout-plans-for-personal-trainers'
  - 'rep-counting-interval'
---

Have you created workout groups in Voice Rep Counter but can't find how to make the exercises play one after another? You are not alone. The setting is on the **Home** screen, not inside the group editor.

**Quick answer:** Scroll to the bottom of the **WORKOUT SESSIONS** card and tick **Play Sequentially** so the checkbox is green. Then use the **▶ button at the top-right of WORKOUT SESSIONS** to play all sessions, the **▶ button beside a group name** to play that group, or select an individual session to begin within its group.

This guide uses screenshots from the app and explains the difference between those controls, including the large **START** button.

## Step 1: Find the Play Sequentially checkbox

1. Open **Voice Rep Counter** on your iPhone or Android phone.
2. Go to the **Home** screen (house icon in the bottom navigation).
3. Scroll down to the **WORKOUT SESSIONS** card, below the current counter and playback controls.
4. Scroll to the **bottom of that card**. Look for **Play Sequentially**, immediately beside **Refresh**.
5. Tap the checkbox until it shows a **green tick**. Sequential playback is now enabled.

![Voice Rep Counter Home screens: the Play Sequentially checkbox ticked in green at the bottom of the Workout Sessions card, with Treadmill run, pull-ups and pullup arranged in groups](/assets/blog/voice-rep-counter-play-sequentially.webp)

**Important:** Creating groups does **not** automatically turn on sequential playback. Grouping and sequential playback are two different controls.

## Step 2: Choose which sessions to play

Once **Play Sequentially** is enabled, the **Play button you use determines the scope** of the sequence.

<div class="table-wrap">
  <table class="compare-table" role="table">
    <caption class="visually-hidden">Playback controls and what each one starts</caption>
    <thead>
      <tr role="row">
        <th scope="col" role="columnheader">Where you tap</th>
        <th scope="col" role="columnheader">What happens</th>
      </tr>
    </thead>
    <tbody>
      <tr role="row">
        <td role="cell" data-label="Where you tap"><strong>▶ Top-right of WORKOUT SESSIONS</strong> (beside the session total)</td>
        <td role="cell" data-label="What happens">Starts <strong>all sessions in sequence, across groups</strong>, in the current app interface.</td>
      </tr>
      <tr role="row">
        <td role="cell" data-label="Where you tap"><strong>▶ Next to a group header</strong>, such as <code>back</code></td>
        <td role="cell" data-label="What happens">Starts <strong>only the sessions in that group</strong>, in their configured order.</td>
      </tr>
      <tr role="row">
        <td role="cell" data-label="Where you tap"><strong>An individual session</strong>, such as <code>pullup</code></td>
        <td role="cell" data-label="What happens">Starts with that session and continues through the following sessions <strong>in the same group</strong>.</td>
      </tr>
    </tbody>
  </table>
</div>

For example, if you have an `Ungrouped` section with *Treadmill run* and *Pull-ups*, plus a `back` group containing *Pullup*, the group ▶ for `back` runs that group's sessions. The top-right ▶ is the control for running the full session collection.

To observe automatic progression, make sure there are **at least two sessions in the selected scope**. A group with a single session can start, but has no second session to advance to.

## Step 3: Don't confuse START with Play Sequentially

Another common point of confusion is the large bright-green **START** button above the workout list—it is visible on the left screen in the screenshots above. It belongs to the **currently selected counter session**.

The large **START** button is **not** the global “play every group” button. If you want all configured sessions to run in order, use the smaller **▶ at the top-right of WORKOUT SESSIONS** after enabling **Play Sequentially**.

The **PAUSE** and **STOP** buttons control the active playback. They do not enable sequential mode.

## Step 4: Make sure your workout groups are set up correctly

In the session setup screen, groups are defined using the **Category (optional)** field—not a separate “sequential group” switch.

- Give sessions that belong together the **same category name**, such as `back` or `leg day`.
- Sessions without a category appear under **Ungrouped**.
- Arrange the sessions in the order you want them to run.
- Add separate **Rest Timer** sessions between Reps Counter sessions if you want audible rest periods.

Example routine within a single category:

<div class="table-wrap">
  <table class="compare-table" role="table">
    <caption class="visually-hidden">Example routine order within one category</caption>
    <thead>
      <tr role="row">
        <th scope="col" role="columnheader">Order</th>
        <th scope="col" role="columnheader">Session</th>
        <th scope="col" role="columnheader">Example setup</th>
      </tr>
    </thead>
    <tbody>
      <tr role="row">
        <td role="cell" data-label="Order">1</td>
        <td role="cell" data-label="Session">Push-ups</td>
        <td role="cell" data-label="Example setup">10 spoken counts, 3 seconds apart</td>
      </tr>
      <tr role="row">
        <td role="cell" data-label="Order">2</td>
        <td role="cell" data-label="Session">Rest</td>
        <td role="cell" data-label="Example setup">60-second Rest Timer</td>
      </tr>
      <tr role="row">
        <td role="cell" data-label="Order">3</td>
        <td role="cell" data-label="Session">Squats</td>
        <td role="cell" data-label="Example setup">12 spoken counts, 4 seconds apart</td>
      </tr>
      <tr role="row">
        <td role="cell" data-label="Order">4</td>
        <td role="cell" data-label="Session">Rest</td>
        <td role="cell" data-label="Example setup">60-second Rest Timer</td>
      </tr>
    </tbody>
  </table>
</div>

Use the **group ▶** to run this category on its own. For more about session types and categories, see [Custom Workout Sessions](/features/custom-sessions/) and [Sequential Workouts](/features/sequential-workouts/). If you are preparing routines for clients, see [workout plans for personal trainers](/blog/workout-plans-for-personal-trainers/).

Voice Rep Counter speaks numbers at the timing you set; it **does not detect your physical repetitions**. A sequence moves forward according to the configured session timers, not by recognizing your movement.

## Troubleshooting: Why isn't sequential playback working?

### I created groups, but nothing plays automatically

Check **Play Sequentially** at the bottom of **WORKOUT SESSIONS**. It must be ticked green. Creating a group alone is not enough.

### I only see one exercise before playback ends

Check which ▶ you used and how many sessions are in that scope. A group ▶ runs only its own group; with just one session there is nothing to advance to. If you want all groups, use the ▶ at the top-right of the **WORKOUT SESSIONS** card.

### I pressed START, but my entire routine did not play

The large **START** button controls the currently displayed session. To begin the complete routine, use the top-right **WORKOUT SESSIONS ▶** instead.

### I don't see Play Sequentially or the group Play buttons

Check whether an updated version of Voice Rep Counter is available from the [App Store](https://apps.apple.com/it/app/voice-rep-counter-coach/id6757661700) or [Google Play](https://play.google.com/store/apps/details?id=com.voiceRepCounter.app). The screenshots in this guide show an interface that includes those controls, and an older app version may look different.

If the controls still do not appear, contact the team with your **app version**, **iPhone/Android platform**, and a **screenshot of WORKOUT SESSIONS**. That makes it easier to identify a version-specific or display issue.

### The next session does not match the order I wanted

Open your saved sessions and check their order and category assignments. Sequential playback follows the configured sequence; it does not automatically decide how to organize your workout.

## Frequently asked questions

### Where is the sequential playback setting?

On **Home**, scroll to the bottom of **WORKOUT SESSIONS**. The **Play Sequentially** checkbox is next to **Refresh**.

### Can I play only one exercise group?

Yes. Turn on **Play Sequentially**, then tap the **small ▶ on that group header**.

### How do I play all workout groups in order?

With **Play Sequentially** enabled, tap the **▶ at the top-right of WORKOUT SESSIONS**. In the interface documented here, that starts sessions across the groups.

### What does Ungrouped mean?

It contains sessions without a value in **Category (optional)**. Add a category to organize them under a named group.

### Do I need a minimum number of sessions?

To see playback advance from one session to the next, you need **two or more sessions** within the scope you started. A single session can still be played by itself.

### Does the app automatically recognize when I finish an exercise?

No. Voice Rep Counter is a **time-based spoken rep pacer and rest timer**. It follows configured durations and counts, not camera or sensor-based movement recognition.

## Ready to try your sequence?

Open the Home screen, enable **Play Sequentially**, and tap the ▶ that matches your intended scope. Try a short two-session routine first to confirm that the transition works as expected.

**Download Voice Rep Counter:** [Android on Google Play](https://play.google.com/store/apps/details?id=com.voiceRepCounter.app) · [iPhone on the App Store](https://apps.apple.com/it/app/voice-rep-counter-coach/id6757661700)

*Screen labels and control placement may change between app versions. This guide describes the interface shown in the accompanying screenshots.*
