gated_AI_coding_scaffold
A research scaffold combining a React frontend and a FastAPI backend to explore gated AI-assisted coding — with a sample flowchart problem and a test runner for executing candidate code against tests.

Overview
This project provides a minimal but complete starting point for experiments in AI-gated code generation. It includes:

A FastAPI backend that serves problems and evaluates submitted code against test cases.

A React frontend for presenting problems and submitting solutions.

A sample flowchart problem used as a worked example.

A test runner that executes candidate code safely and reports pass/fail results.

Tech Stack
Layer	Technology
Frontend	React
Backend	FastAPI (Python)
Tooling	Git, npm, venv
Project Structure
text


gated_AI_coding_scaffold/
├── backend/            # FastAPI application
│   ├── main.py         # API entry point
│   ├── problems/       # Problem definitions
│   └── runner/         # Code execution + test harness
├── frontend/           # React application
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
