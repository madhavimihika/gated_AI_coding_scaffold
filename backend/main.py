import subprocess, sys
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health():
    return {"status": "ok"}

class RunRequest(BaseModel):
    code: str
    problem_id: int

# test cases per problem: (input, expected output)
TESTS = {
    1: [("4", "Even"), ("7", "Odd"), ("0", "Even"), ("13", "Odd")]
}

@app.post("/api/run")
def run_code(req: RunRequest):
    results = []
    for given, expected in TESTS[req.problem_id]:
        try:
            p = subprocess.run(
                [sys.executable, "-c", req.code],
                input=given, capture_output=True, text=True, timeout=5,
            )
            got = p.stdout.strip()
            error = p.stderr.strip()
        except subprocess.TimeoutExpired:
            got, error = "", "Timed out"
        results.append({
            "input": given,
            "expected": expected,
            "got": got,
            "passed": got == expected,
            "error": error,
        })
    return {"passed": all(r["passed"] for r in results), "results": results}