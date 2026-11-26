# 🪄 MAGiF: Mulit-Agent Generative Formalization

(formerly GAMA)

A Python and Prolog-based simulator that enables users to create, simulate, and analyze strategic interactions using autoformalizing agents. The project supports game-theoric experiments and includes tools for validating autoformalized Prolog programs. Currently, it supports 2x2 simultaneous-move games, but its modular architecture allows for extensions to other types of games.

<p align="center">
  <img src="assets/gama.png" width="600">
</p>

## 📑 Table of Contents

- ✨ [Features](#-features)
- 🤖 [Agent Model](#-agent-model)
- 🚀 [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Part A: Core library](#part-a-core-library)
  - [Part B: Web UI](#part-b-web-ui-backend--frontend)
- ⚙️ [Experiment Configuration](#%EF%B8%8F-experiment-configuration)
- 🗂️ [Project Structure](#%EF%B8%8F-project-structure)
- 📚 [Examples](#-examples)
- 🛠️ [Built With](#%EF%B8%8F-built-with)
- 👥 [Authors](#-authors)

## ✨ Features

- **Autoformalization of Game Rules and Strategies**: Use agents to autoformalize game rules, strategies, or both using natural language descriptions as input.
- **Configurable Tournament Parameters**: Easily customize the number of agents, rounds, and target payoffs.
- **Results Logging**: Automatically log tournament results for analysis.
- **Modular Design**: Easily extendable and modifiable for other types of games.

## 🤖 Agent Model

<p align="center">
  <img src="assets/agent_model.png" width="400">
</p>

## 🚀 Getting Started

This is the single install guide for the whole repository. It has two parts:

- **[Part A: Core library](#part-a-core-library)** for running the simulator, the tutorial and the experiments.
- **[Part B: Web UI](#part-b-web-ui-backend--frontend)** for the FastAPI backend and Next.js frontend. Do Part A first.

Both parts share **one virtual environment**, `.venv`, in the repository root.

Commands are shown for **PowerShell (Windows)** and **bash (macOS/Linux)**.

### Prerequisites

| Tool | Needed for | Notes |
|------|-----------|-------|
| Git | Part A, B | |
| [uv](https://docs.astral.sh/uv/getting-started/installation/) | Part A, B | Manages Python 3.9+ and the virtual environment |
| [SWI-Prolog](https://www.swi-prolog.org/Download.html) | Part A, B | `swipl` must be on your `PATH` |
| OpenAI API key | Part A, B | Used by default. For another LLM, implement the interface in [`magif/utils/base_lm.py`](magif/utils/base_lm.py) |
| Node.js 20+ and npm | Part B only | Frontend |
| MongoDB | Part B only | Backend. Provide its connection string as `DATABASE_URL` |

### Part A: Core library

1. **Clone the repository**
    ```bash
    git clone https://github.com/dicelab-rhul/GAMA.git
    cd GAMA
    ```

2. **Create the virtual environment**
    ```bash
    uv venv
    ```

3. **Activate it**
    ```powershell
    # PowerShell
    .venv\Scripts\Activate.ps1
    ```
    ```bash
    # macOS / Linux
    source .venv/bin/activate
    ```

4. **Install the library in editable mode**
    ```bash
    uv pip install -e .
    ```
    Without uv: `python -m venv .venv`, activate it, then `pip install -e .`.

5. **Set your OpenAI API key**
    ```powershell
    # PowerShell
    $env:OPENAI_API_KEY = "sk-..."
    ```
    ```bash
    # macOS / Linux
    export OPENAI_API_KEY="sk-..."
    ```

6. **Verify**
    ```bash
    swipl --version
    python -c "import magif; print('magif OK')"
    ```

`python installer.py` automates steps 2 to 4 and checks for SWI-Prolog, but it creates a `magif-env` folder instead of `.venv`. Use the steps above if you plan to do Part B.

Next: the [tutorial](tutorial/Tutorial.ipynb), which runs locally or in Colab: [![Open in Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/dicelab-rhul/GAMA/blob/main/tutorial/Tutorial.ipynb)

### Part B: Web UI (backend + frontend)

Complete Part A first and keep `.venv` activated.

#### Backend (FastAPI, port 8000)

1. **Install the backend dependencies** (from the repository root)
    ```bash
    uv pip install -e ".[backend]"
    ```

2. **Create the environment file**
    ```powershell
    # PowerShell
    Copy-Item user_interface\backend\.env.sample user_interface\backend\.env
    ```
    ```bash
    # macOS / Linux
    cp user_interface/backend/.env.sample user_interface/backend/.env
    ```
    Then edit `user_interface/backend/.env`:

    | Variable | Meaning |
    |----------|---------|
    | `DATABASE_URL` | MongoDB connection string |
    | `SECRET_KEY` | Any long random string, used to sign login tokens |
    | `ACCESS_TOKEN_EXPIRE_MINUTES` | Token lifetime in minutes (default `300`) |
    | `OPENAI_API_KEY` | Your OpenAI key |

3. **Start the server**
    ```bash
    cd user_interface/backend
    uv run uvicorn src.main:app --reload --port 8000
    ```
    The API docs are at <http://127.0.0.1:8000/docs>.

4. **Create the first user**: open `/docs`, run `POST /users/` with `name`, `email`, `password` and `isAdmin: true`. You will use these credentials to log in to the UI.

#### Frontend (Next.js, port 3000)

1. **Create the environment file** (from the repository root)
    ```powershell
    # PowerShell
    Copy-Item user_interface\frontend\.env.sample user_interface\frontend\.env
    ```
    ```bash
    # macOS / Linux
    cp user_interface/frontend/.env.sample user_interface/frontend/.env
    ```
    The defaults (`NEXT_PUBLIC_API_URL=http://127.0.0.1:8000`, `NEXT_PUBLIC_SOCKET_URL=ws://127.0.0.1:8000`) match the backend above.

2. **Install and start**
    ```bash
    cd user_interface/frontend
    npm install
    npm run dev
    ```

3. **Open** <http://localhost:3000> and log in with the user you created.

#### Running it again later

Run these in two terminals:

```bash
# Terminal 1: backend
cd user_interface/backend
uv run uvicorn src.main:app --reload --port 8000
```
```bash
# Terminal 2: frontend
cd user_interface/frontend
npm run dev
```

Component-specific notes: [backend](user_interface/backend/README.md), [frontend](user_interface/frontend/README.md).

## ⚙️ Experiment Configuration

A sample configuration file is located at `unit_tests/CONFIG/test_config.ini`:

```ini
[Paths]
GAME_DIR = unit_tests/DATA/GAMES/
GAME_EXAMPLES_DIR = unit_tests/DATA/GAME_EXAMPLES/
STRATEGY_EXAMPLES_DIR = unit_tests/DATA/STRATEGY_EXAMPLES/
OUT_DIR = unit_tests/LOGS/
SOLVER_PATH = magif/solver/solver.pl
GAME_TEMPLATE_PATH = DATA/PROMPTS/game_prompt_template.txt
STRATEGY_TEMPLATE_PATH = DATA/PROMPTS/strategy_prompt_template.txt
FEEDBACK_TEMPLATE_PATH = DATA/PROMPTS/feedback_prompt_template.txt
STRATEGY_PATH = DATA/STRATEGIES/tit-for-tat.pl
STRATEGY_DESCRIPTION = DATA/STRATEGY_DESCRIPTIONS/default_move.txt
GAME_PATH = unit_tests/DATA/sample_game_rules.pl
AGENT_JSON = unit_tests/LOGS/agent_Jekuti.json

[Params]
num_agents = 2
num_rounds = 4
target_payoffs = 3;23
max_attempts = 5
```

Paths should be relative to the project's root directory.

## 🗂️ Project Structure

```bash
GAMA/
├── DATA/
├── LOGS/
├── experiments/
├── lms/
│   │── gpt4.py
│   └── claude.py/
├── magif/
│   ├── agent
│   │   ├── agent.py
│   │   ├── memory.py
│   │   └── mind.py
│   ├── autoformalizer
│   │   └── autoformalizer.py
│   ├── environment
│   │   ├── agent_pool.py
│   │   ├── environment.py
│   │   └── match_maker.py
│   ├── game
│   │   └── game.py
│   ├── solver
│   │   ├── solver.pl
│   │   └── solver.py
│   ├── utils
│   │   ├── base_lm.py
│   │   ├── data_object.py
│   │   ├── setup_logger.py
│   │   ├── utils.py
│   │   └── validator.py
├── user_interface/
│   ├── backend/
│   └── frontend/
├── LICENSE
├── pyproject.toml
├── README.md
├── setup.py
└── requirements.txt
```

## 📚 Examples
You can refer to [unit_tests](unit_tests) for examples. 
1. **Creating agents**
    ```bash
    python3 agent_creation_test.py
    ```
2. **Tournament**
    ```bash
    python3 tournament_test.py
    ```    

## 🛠️ Built With
- Python 🐍
- SWI-Prolog ⚙️
- OpenAI GPT 🤖
- Anthropic's Claude 🤖

## 👥 Authors

Agnieszka Mensfelt </br>
Kostas Stathis </br>
Vince Trencsenyi
