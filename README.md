# Relay Grid

A two-player pass-and-play puzzle for an event booth. Open index.html in Chrome or another modern browser. There is no installation, service, login, or connection required for local play.

Each player gets three 20-second turns. Connect Start to Exit through every relay without visiting a tile twice. Each finished route earns 100 points plus 5 points per displayed second remaining. Players get rotated versions of the same puzzles. The display is shared, so the second player can learn by watching. The game uses fictional content and stores no player information.

## Verification

Run node --test engine.test.cjs for the eight puzzle-engine checks. Open browser-check.html and inspect the body data-result attribute to reproduce the Chrome integration check. The check plays six turns, tests keyboard focus and undo, verifies the score and restart, then checks rejection of a move after the deadline.

## Draft submission copy

Relay Grid gives two visitors a shared-screen, sub-three-minute booth challenge. Each player routes a signal across a 4×4 grid by visiting every relay before the exit. The puzzles are rotated for the second player, which preserves difficulty in terms of path layout. A small board, color and text labels, and keyboard controls let players learn the rules on the spot.

## Demo outline

1. Show the board and explain the route in 15 seconds.
2. Play a turn and show the relay restriction, undo, and a successful exit.
3. Hand off to Player 2 and show the rotated board and scores.
4. Show a completed match and the restart button.

## Submission status

Private prototype. Codex assisted with development. JetBrains use has yet to be demonstrated. An eligible entry must include substantive development using one of the organizer's accepted JetBrains tools, a public open-source repository with an approved license, a judge-accessible web demo, a public YouTube video, and the Devpost entry. No deployment or external submission has taken place.
