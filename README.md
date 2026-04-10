# Notes Manager System - Portfolio Task B2

This repository contains the full prototype for the Notes Manager System, developed as part of Portfolio Task B2.


## Introduction
This project was developed as part of the CET252 module to demonstrate the use of Agile practices and DevOps tools in modern software development. The system allows users to manage notes through a full CRUD-based REST API and a client-side interface.


## Project Structure
- `API/`: Node.js/Express REST API with SQLite database. Contains:
  - `server.js`: Main API server.
  - `notes.db`: SQLite database seeded with 20 records.
  - `seed.js`/`seed.py`: Seeding scripts.
  - `.git/`: API source control history.
- `CLIENT/`: High-fidelity client application (Vanilla JS/CSS).
  - `index.html`: Modern Dashboard UI.
  - `style.css`: Glassmorphism design system.
  - `tests/`: Functional tests using TestCafe.
- `APIDOC/`: Generated API Documentation website.
- `DESIGNS/`: Design artifacts:
  - `lo_fidelity.png`: Initial wireframe.
  - `high_fidelity.png`: Interactive prototype mockup.
  - `kanban.png`: Project management board.

## Prerequisites
- Node.js (v20.10.0 LTS or higher - current dev: v25.x)
- npm or yarn

## How to Run

### 1. Start the API
1. Open a terminal in `cet252/API`.
2. Run `npm install`.
3. Run `npm start`.
4. The server will be available at `http://localhost:3000`.

### 2. View API Documentation
Open `cet252/APIDOC/index.html` in your web browser.

### 3. Start the Client
1. Open a terminal in `cet252/CLIENT`.
2. Run `npm install`.
3. Run `npm start`.
4. The client will be available at `http://localhost:8080`.
   *(Alternatively, just open `CLIENT/index.html` directly in a browser)*.

## Functional Testing
Functional tests are located in `CLIENT/tests/`. To run them (requires Chrome):
1. Navigate to the `CLIENT` folder.
2. Ensure both API and Client are running.
3. run `npm test`.

## Technical Requirements Fulfilled
- REST API developed using Node.js and Express providing full CRUD functionality (GET, POST, PUT, DELETE)
- SQLite database implemented with 20 realistic seeded records
- API documentation generated using APIDOC
- High-fidelity interactive prototype designed using Figma
- Client-side application developed using HTML, CSS and JavaScript, integrated with API
- Version control managed using Git with multiple commits and branching
- Functional testing implemented using TestCafe