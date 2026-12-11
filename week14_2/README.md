# Week 14.2 — Node.js Challenge

Xasanov Elbek · Student ID 202537363 · Web Programming K0126002

The Friday Node.js lab: a built-in `http` server, the grades challenge, four core
exercises and a personal-page update. The browser page is static, so the live
route panel works only while the Node server is running on your own machine.

## Run the server

```bash
cd week14_2
npm install
cp env.example .env      # PORT=3000
npm run start
```

Then open <http://127.0.0.1:3000/> for the raw response, or load the course page
from a local static server and use the **Node server lab** route buttons.

## Grades challenge

```bash
cd week14_2
npm run grades
# or: node challenge/grades.js challenge/students.json challenge/grades.json
```

The script validates every student (a name and exactly three scores from 0 to
100), writes `challenge/grades.json`, and prints a table to the terminal.

## Exercises

```bash
npm run exercise:read-file
npm run exercise:modules
npm run exercise:list-files
npm run exercise:gitignore
```

## Files

- `node-lab/server.js` — `http`, `fs/promises`, `path` and `dotenv`
- `challenge/grades.js` — validation, averages, letter grades, JSON report
- `exercises/` — file reads, CommonJS modules, directory listing, `.gitignore`
- `task1.html` — the Dune-themed lab page with the live calculator

Never commit `node_modules/` or `.env`; both are listed in `.gitignore`.
