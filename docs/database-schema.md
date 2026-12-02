# Pecs Saturday Baller — Database Schema

## Core decisions

- Bean Vests and No Vests are match-specific sides, not permanent teams.
- `Match.playersPerSide` stores the format, such as 7 for 7v7 or 8 for 8v8.
- `Match.durationMinutes` stores the total number of minutes available in that match.
- Final scores are nullable until set by an administrator.
- Player season statistics are derived from match participation records.
- Players are deactivated rather than deleted so historical results remain intact.

## Models

### User and authentication

`User`, `Account`, `Session`, and `VerificationToken` support NextAuth. A user has a
`PLAYER` or `ADMIN` role and may be linked one-to-one with an existing player.

### Player

Stores the public football profile and private admin notes:

- name
- position
- optional jersey number
- active or inactive status
- default minutes
- joined date
- optional linked user

Appearances, goals, and total minutes are not duplicated on this model. They are
aggregated from finalized match participations.

### Match

Stores:

- kickoff date and time
- venue
- workflow status
- Bean Vests and No Vests labels
- players per side
- match duration in minutes
- optional final score for each side
- creating administrator

`playersPerSide` and `durationMinutes` are required positive integers at the API
validation boundary. Common examples are 7 players and 60 minutes, or 8 players
and 70 minutes.

### MatchParticipation

The join record between a player and a match stores:

- assigned side
- minutes played
- goals scored
- whether the player started

The `(matchId, playerId)` pair is unique, so a player cannot appear on both sides
of one match. Players marked Out in the UI should have no participation record.
Minutes played must be between zero and the parent match's `durationMinutes`.

### GoalEvent

Stores optional goal-level detail for minute markers. `goalsScored` on the
participation supports fast admin editing and totals; when goal events are used,
the server must keep their count consistent with `goalsScored` inside one
transaction.

## Server invariants

- Only admins can mutate players, matches, lineups, scores, goals, or minutes.
- A final score is required before a match can be finalized.
- Participation minutes cannot exceed match duration.
- Each side cannot exceed `playersPerSide` selected participants.
- Final scores should equal the sum of player goals unless an explicit own-goal
  or administrative adjustment model is introduced.
- Finalizing a match and its player statistics must happen transactionally.
- Public statistics only include finalized matches.
