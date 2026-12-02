# JavaScript Console Quiz Game (Lab 4)

A simple quiz game that runs entirely in the browser console. No HTML or DOM needed.

## Features
- Questions stored in an array (`quizQuestions`) of `{ question, answer }` objects
- `runQuiz()` function loops through questions with a `for` loop
- Input taken with `prompt()`, feedback shown with `alert()`
- Answers compared using `trim()` and `toLowerCase()` (case and extra spaces ignored)
- Score tracked and final score shown at the end (6 questions)

## How to Run
1. Open any browser (Chrome / Edge / Firefox).
2. Press `F12` (or `Ctrl+Shift+J`) to open the Console tab.
3. Copy the full code from `quiz.js`, paste it into the console and press `Enter`.
4. Answer each prompt; you will get feedback after every question and the final score at the end.

## Concepts Used
Arrays, objects, functions, `for` loop, `if-else`, `prompt()`, `alert()`, `toLowerCase()`, `trim()`.

## Possible Improvements
Multiple-choice options, per-question timer, hints, high scores with localStorage, restart option.
