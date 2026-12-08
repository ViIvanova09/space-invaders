# Game Model State Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make `GameModel` the tested source of truth for the player's score, health, lives, level, and game status.

**Architecture:** Keep `GameModel` as a plain TypeScript class with no PixiJS imports. This first increment changes only the model and its tests; connecting health and status to `GameController`, `PlayerHealthBar`, and `index.ts` will be a later increment.

**Tech Stack:** TypeScript 5.8, Node.js 20+, Node `assert`, `ts-node`

**Spec:** `docs/mvc-architecture.md`

## Global Constraints

- `GameModel` must not import or use PixiJS.
- Initial score is `0`, maximum and initial health are `150`, initial lives are `3`, and initial level is `1`.
- Each alien hit awards `10` points.
- Each player hit removes `50` health and one life.
- Health and lives cannot fall below `0`.
- Game status is one of `playing`, `gameOver`, or `victory`.
- This increment must not change the current PixiJS views or gameplay wiring.

## Review Focus

- Repeated player hits after health reaches zero keep health and lives at zero; covered by the damage assertions in Task 1.
- Reset after a game-over restores every initial value, not only the score; covered by the reset assertions in Task 1.
- Changing the score does not alter health, lives, level, or status; covered by the scoring assertions in Task 1.
- Advancing beyond the available three levels does not produce an invalid level; covered by the level-boundary assertions in Task 1.
- Model code remains independent of browser and PixiJS APIs; covered by running the model test directly in Node in Task 1.

---

### Task 1: Complete and test `GameModel`

**Files:**
- Create: `tsconfig.test.json`
- Create: `tests/models/GameModel.test.ts`
- Modify: `package.json`
- Modify: `src/models/GameModel.ts`

**Interfaces:**
- Consumes: Existing `GameModel`, `LEVELS.length` concept represented by a `maxLevel` constructor value that defaults to `3`.
- Produces: `GameStatus`, `getScore(): number`, `getHealth(): number`, `getLives(): number`, `getLevel(): number`, `getGameStatus(): GameStatus`, `addScore(): void`, `takeDamage(): void`, `advanceLevel(): void`, `setGameStatus(status: GameStatus): void`, and `reset(): void`.

- [ ] **Step 1: Add a Node-compatible TypeScript test configuration**

Create `tsconfig.test.json` extending the main configuration, override `module` with `CommonJS` and `moduleResolution` with `node`, and include `src/models/**/*.ts` and `tests/**/*.ts`.

- [ ] **Step 2: Add the model test command**

Add this script to `package.json`:

```json
"test:model": "ts-node --project tsconfig.test.json tests/models/GameModel.test.ts"
```

- [ ] **Step 3: Write the failing initial-state and scoring assertions**

In `tests/models/GameModel.test.ts`, use `node:assert/strict` to assert that a new model has score `0`, health `150`, lives `3`, level `1`, and status `playing`. Assert that `addScore()` changes only the score to `10`, then `20`.

- [ ] **Step 4: Write the failing damage and lower-bound assertions**

Call `takeDamage()` four times. Assert the successive health/lives pairs are `[100, 2]`, `[50, 1]`, `[0, 0]`, and `[0, 0]`.

- [ ] **Step 5: Write the failing status, level, and reset assertions**

Assert `setGameStatus("victory")` updates the status. Call `advanceLevel()` three times and assert the level stops at `3`. After changing all state, call `reset()` and assert every initial value is restored.

- [ ] **Step 6: Run the model test to verify it fails**

Run: `npm run test:model`

Expected: FAIL because the new model methods and state behavior are not implemented yet.

- [ ] **Step 7: Implement the model API**

In `src/models/GameModel.ts`, export `type GameStatus = "playing" | "gameOver" | "victory"`. Add explicit return types to every public method, use private readonly values for points per alien and damage per hit, accept `maxLevel = 3` in the constructor, clamp health/lives at zero, clamp level at `maxLevel`, and make `reset()` restore all initial state.

- [ ] **Step 8: Run the focused model test**

Run: `npm run test:model`

Expected: PASS with no assertion errors.

- [ ] **Step 9: Run project verification**

Run: `npx tsc --noEmit`

Expected: exit code `0` with no TypeScript errors.

Run: `npm run lint`

Expected: the existing unused `enemyBulletSystem` error in `src/index.ts` may remain; no new lint errors may come from `GameModel.ts`.

- [ ] **Step 10: Commit the model increment**

```bash
git add package.json tsconfig.test.json tests/models/GameModel.test.ts src/models/GameModel.ts
git commit -m "feat: model game state"
```
