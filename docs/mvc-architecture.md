# Proposed MVC Architecture

This document describes the proposed practical MVC structure for the Space Invaders project.

![Space Invaders MVC architecture diagram](./mvc-architecture.svg)

## Mermaid source

```mermaid
flowchart TD
    Player[Player input] --> Controller
    Ticker[PixiJS ticker] --> Controller

    subgraph ControllerLayer[Controller]
        Controller[GameController]
    end

    subgraph ModelLayer[Model]
        Model[GameModel]
        State[Score, health, lives,<br/>level and game status]
        Model --- State
    end

    subgraph ViewLayer[Views]
        GameView[GameView]
        ScoreView[ScoreView]
        HealthView[HealthView]
        Screens[Start, game-over<br/>and victory screens]
        Entities[Spaceship, aliens<br/>and bullets]
    end

    Controller -->|Changes game state| Model
    Model -->|Provides current state| Controller
    Controller -->|Updates the display| GameView

    GameView --> ScoreView
    GameView --> HealthView
    GameView --> Screens
    GameView --> Entities

    Entities -->|Collision events| Controller
```

## Responsibilities

### Model

`GameModel` contains the game state and methods that change it. It must not import or use PixiJS.

- Store the score, health, remaining lives, current level, and game status.
- Increase and reset the score.
- Apply player damage.
- Change the game status to `playing`, `gameOver`, or `victory`.
- Reset the state for a new game.

### View

The view contains the PixiJS objects and displays the current model state.

- `GameView` owns the main world container.
- `ScoreView` displays the score.
- `HealthView` displays the player's health.
- Screen views display the start, game-over, and victory screens.
- The spaceship, aliens, and bullets remain visual game entities.

The view does not decide when the player wins, loses health, or earns points.

### Controller

`GameController` connects the model to the views and coordinates the game rules.

- Handle keyboard input and the PixiJS ticker.
- Detect or coordinate collisions.
- Tell the model when the score or health changes.
- Read the resulting state from the model.
- Update the relevant views.
- Start, stop, and reset the game.

### Application entry point

`index.ts` should only initialize PixiJS, load assets, create the MVC objects, and connect them:

```ts
const model = new GameModel();
const view = new GameView(app, assets);
const controller = new GameController(model, view);

controller.initialize();
```

## Proposed dependency rule

```mermaid
flowchart LR
    Index[index.ts] --> Controller[GameController]
    Index --> Model[GameModel]
    Index --> View[GameView]
    Controller --> Model
    Controller --> View
    View -. must not change .-> Model
    Model -. must not import .-> PixiJS[PixiJS]
```

The controller is the only layer that coordinates the model and the view. This keeps the game rules separate from PixiJS rendering and makes the model easier to test.
