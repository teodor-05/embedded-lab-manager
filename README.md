# Embedded Lab Manager
An application for tracking laboratory equipment, used to monitor and allocate components for practical electronic setups.

## Data model
| Field | Type | Notes |
|---|---|---|
| Component | text | required, max 100 chars |
| Allocated | boolean | toggled from the list, default false |
| Type | fixed values | Sensor, Actuator, Display, Microcontroller |
| Project | relation | Digital Safe, Parking Assistant, Alarm System |
| User | relation | the owner of the item (from week 11) |

Sample data used across all stages:
1. Ultrasonic Sensor HC-SR04, active, Sensor
2. I2C LCD Display, done, Display
3. Arduino Uno Board, active, Microcontroller

## AI usage
Tool   | Used for
Gemini | Structuring the README file and generating the initial HTML/CSS code (Stage 1).

Details per stage: see the `ai-log/` folder.

## How to run
Open `index.html` in a browser. No build step, no server.

## Status
[x] Stage 1: static mockup
[x] Stage 2: data logic in JavaScript
[x] Stage 3: Vite and React project
[x] Stage 4: components rendered from data
[x] Stage 5: local state and events
[x] Stage 6: data from a mock API
[x] Stage 7: form and validation
[x] Stage 8: routing and detail page
[x] Stage 9: own backend with Express
[x] Stage 10: MariaDB and full CRUD
[x] Stage 11: authentication with JWT


## Stage 1 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S1-R1 | README: description, fields, sample data, how to run | [README.md] (https://github.com/teodor-05/embedded-lab-manager/blob/d117001c78c303eaa698b416ffd45bbd3247eacf/README.md?plain=1#L1-L24) | read |
| S1-R2 | AI usage section | [README.md](https://github.com/teodor-05/embedded-lab-manager/blob/068c4469025540b8b7de68b921fee3dd3d13398d/README.md?plain=1#L17-L21) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/teodor-05/embedded-lab-manager/blob/068c4469025540b8b7de68b921fee3dd3d13398d/ai-log/etapa-01.md?plain=1#L1-L16) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html](https://github.com/teodor-05/embedded-lab-manager/blob/068c4469025540b8b7de68b921fee3dd3d13398d/index.html#L1-L71) | open the page |
| S1-R5 | finished card looks different | [style.css](https://github.com/teodor-05/embedded-lab-manager/blob/068c4469025540b8b7de68b921fee3dd3d13398d/style.css#L144-L152) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css](https://github.com/teodor-05/embedded-lab-manager/blob/068c4469025540b8b7de68b921fee3dd3d13398d/style.css#L149-L152) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [style.css](https://github.com/teodor-05/embedded-lab-manager/blob/068c4469025540b8b7de68b921fee3dd3d13398d/style.css#L137-L142) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [Commit Link](https://github.com/teodor-05/embedded-lab-manager/commit/068c4469025540b8b7de68b921fee3dd3d13398d) | commit history |


## Stage 2: data logic
Plain JavaScript, no DOM. `components.js` holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Stage 2 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S2-R1 | JS file linked, logs on page load | [index.html](https://github.com/teodor-05/embedded-lab-manager/blob/23639f4da4486c64328428e4a8595e4e6bb96481/index.html#L75) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [components.js](https://github.com/teodor-05/embedded-lab-manager/blob/23639f4da4486c64328428e4a8595e4e6bb96481/components.js#L2-L8) | read |
| S2-R3 | list, count, search, add, toggle, delete | [components.js](https://github.com/teodor-05/embedded-lab-manager/blob/23639f4da4486c64328428e4a8595e4e6bb96481/components.js#L11-L65) | console output |
| S2-R4 | add rejects empty name and invalid tag | [components.js](https://github.com/teodor-05/embedded-lab-manager/blob/23639f4da4486c64328428e4a8595e4e6bb96481/components.js#L31-L44) | last 2 console lines |
| S2-R5 | original array unchanged after add | [components.js](https://github.com/teodor-05/embedded-lab-manager/blob/23639f4da4486c64328428e4a8595e4e6bb96481/components.js#L74-L76) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](https://github.com/teodor-05/embedded-lab-manager/blob/b894194b66dd4cf3f3d4df2b8b70847f72e39114/README.md?plain=1#L33-L34), [ai-log/etapa-02.md](https://github.com/teodor-05/embedded-lab-manager/blob/23639f4da4486c64328428e4a8595e4e6bb96481/ai-log/etapa-02.md?plain=1#L1-L16) | read |
| S2-R7 | commit "Stage 2" pushed | [Commit Link](https://github.com/teodor-05/embedded-lab-manager/commit/23639f4da4486c64328428e4a8595e4e6bb96481) | commit history |


## Stage 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2
moved into the main component; the list is still printed raw.

## How to run
cd frontend
npm install
npm run dev
Then open the address printed in the terminal (http://localhost:5173).

## Stage 3 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S3-R1 | npm run dev starts without errors | [frontend/package.json](https://github.com/teodor-05/embedded-lab-manager/blob/0c59d507639e26aec3a5d4b79221cf589153e921/frontend/package.json#L6-L11) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx](https://github.com/teodor-05/embedded-lab-manager/blob/0c59d507639e26aec3a5d4b79221cf589153e921/frontend/src/App.jsx#L8-L18) | edit data, save |
| S3-R3 | data from README, not from the example | [frontend/src/App.jsx](https://github.com/teodor-05/embedded-lab-manager/blob/0c59d507639e26aec3a5d4b79221cf589153e921/frontend/src/App.jsx#L1-L5) | compare with README |
| S3-R4 | stage 1 styles reused | [frontend/src/App.css](https://github.com/teodor-05/embedded-lab-manager/blob/0c59d507639e26aec3a5d4b79221cf589153e921/frontend/src/App.css#L1-L28) | look at the page |
| S3-R5 | node_modules ignored, build passes | [frontend/.gitignore](https://github.com/teodor-05/embedded-lab-manager/blob/0c59d507639e26aec3a5d4b79221cf589153e921/frontend/.gitignore#L1-L14) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md](<https://github.com/teodor-05/embedded-lab-manager/blob/0c59d507639e26aec3a5d4b79221cf589153e921/README.md?plain=1#L62-L70), [ai-log/etapa-03.md](https://github.com/teodor-05/embedded-lab-manager/blob/830a3c296bd031f723225fa4e41a694bea8be3f7/ai-log/etapa-03.md?plain=1#L1-L16) | read |
| S3-R7 | commit "Stage 3" pushed | [Commit Link](https://github.com/teodor-05/embedded-lab-manager/commit/0c59d507639e26aec3a5d4b79221cf589153e921) | commit history |


## Stage 4: components
The list is rendered from the data, through two components:
`ComponentList` receives the whole array and renders one card per item.
`ComponentCard` receives a single item through props and displays it.


## Stage 4 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/] https://github.com/teodor-05/embedded-lab-manager/tree/87feb7c4ddfc5b9e7cfdaa601dd0e6e28cbafef0/frontend/src/components | open folder |
| S4-R2 | card receives data through props | [ComponentCard.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/87feb7c4ddfc5b9e7cfdaa601dd0e6e28cbafef0/frontend/src/components/ComponentCard.jsx#L9-L21 | read |
| S4-R3 | map + key={id}, no console warnings | [ComponentList.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/87feb7c4ddfc5b9e7cfdaa601dd0e6e28cbafef0/frontend/src/components/ComponentList.jsx#L12-L13 | F12, Console |
| S4-R4 | message for empty list | [ComponentList.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/87feb7c4ddfc5b9e7cfdaa601dd0e6e28cbafef0/frontend/src/components/ComponentList.jsx#L5-L7 | set array to [] |
| S4-R5 | state changes the card look | [ComponentCard.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/87feb7c4ddfc5b9e7cfdaa601dd0e6e28cbafef0/frontend/src/components/ComponentCard.jsx#L11 | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md] https://github.com/teodor-05/embedded-lab-manager/blob/87feb7c4ddfc5b9e7cfdaa601dd0e6e28cbafef0/README.md?plain=1#L85-L88, [ai-log/etapa-04.md] https://github.com/teodor-05/embedded-lab-manager/blob/87feb7c4ddfc5b9e7cfdaa601dd0e6e28cbafef0/ai-log/etapa-04.md?plain=1#L1-L16 | read |
| S4-R7 | commit "Stage 4" pushed | [Commit Link] https://github.com/teodor-05/embedded-lab-manager/commit/87feb7c4ddfc5b9e7cfdaa601dd0e6e28cbafef0 | commit history |


## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are lost on refresh.

## Stage 5 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | list kept in useState, in App | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/526a109df483aaac17568ce376a658d75e4ce082/frontend/src/App.jsx#L15 | read |
| S5-R2 | toggling changes state and card look | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/526a109df483aaac17568ce376a658d75e4ce082/frontend/src/App.jsx#L18-L22, [ComponentCard.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/526a109df483aaac17568ce376a658d75e4ce082/frontend/src/components/ComponentCard.jsx#L13-L16 | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/526a109df483aaac17568ce376a658d75e4ce082/frontend/src/App.jsx#L24-L26, [ComponentCard.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/526a109df483aaac17568ce376a658d75e4ce082/frontend/src/components/ComponentCard.jsx#L25-L31 | click Delete |
| S5-R4 | header counter derived, not in state | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/526a109df483aaac17568ce376a658d75e4ce082/frontend/src/App.jsx#L34 | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/526a109df483aaac17568ce376a658d75e4ce082/frontend/src/App.jsx#L18-L26 | read |
| S5-R6 | light/dark toggle: state + data-theme on html | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/526a109df483aaac17568ce376a658d75e4ce082/frontend/src/App.jsx#L28-L32, [App.css] https://github.com/teodor-05/embedded-lab-manager/blob/526a109df483aaac17568ce376a658d75e4ce082/frontend/src/App.css#L201-L214 | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md]https://github.com/teodor-05/embedded-lab-manager/blob/a2d7b50525091c694dedb7805bb47bceda050665/README.md?plain=1#L104-L105, [ai-log/etapa-05.md] https://github.com/teodor-05/embedded-lab-manager/blob/a2d7b50525091c694dedb7805bb47bceda050665/ai-log/etapa-05.md?plain=1#L1-L16 | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [Commit Link] https://github.com/teodor-05/embedded-lab-manager/commit/526a109df483aaac17568ce376a658d75e4ce082 | commit history |


## Stage 6: data from a mock API
The components list is served by json-server from `db.json`. The app fetches it on load and shows a loading state and an error state. 

To run the project, open two terminals:
`npm run dev` # terminal 1, http://localhost:5173
`npm run api` # terminal 2, http://localhost:3001

## Stage 6 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | npm run api starts, route shows JSON | [package.json] https://github.com/teodor-05/embedded-lab-manager/blob/8465d52521255ca0422ad6faf38768ed1d1d4cdd/frontend/package.json#L11, [db.json] https://github.com/teodor-05/embedded-lab-manager/blob/9ffe5a5219e194122702e1232821cfe2fb1ea4d5/frontend/db.json#L1-L9 | open localhost:3001/components |
| S6-R2 | data no longer in React code | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/9ffe5a5219e194122702e1232821cfe2fb1ea4d5/frontend/src/App.jsx#L11 | read |
| S6-R3 | loading message while waiting | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/9ffe5a5219e194122702e1232821cfe2fb1ea4d5/frontend/src/App.jsx#L76 | --delay 4000 |
| S6-R4 | error message when API is down | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/9ffe5a5219e194122702e1232821cfe2fb1ea4d5/frontend/src/App.jsx#L78-L82 | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [api.js] https://github.com/teodor-05/embedded-lab-manager/blob/9ffe5a5219e194122702e1232821cfe2fb1ea4d5/frontend/src/api.js#L4, [.env.example] https://github.com/teodor-05/embedded-lab-manager/blob/9ffe5a5219e194122702e1232821cfe2fb1ea4d5/frontend/.env.example#L2 | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md] https://github.com/teodor-05/embedded-lab-manager/blob/9ffe5a5219e194122702e1232821cfe2fb1ea4d5/README.md?plain=1#L120-L125, [ai-log/etapa-06.md] https://github.com/teodor-05/embedded-lab-manager/blob/9ffe5a5219e194122702e1232821cfe2fb1ea4d5/ai-log/etapa-06.md?plain=1#L1-L21 | read |
| S6-R7 | commit "Stage 6" pushed | [Commit Link] https://github.com/teodor-05/embedded-lab-manager/commit/9ffe5a5219e194122702e1232821cfe2fb1ea4d5 | commit history |


## Stage 7: form and validation
Components can be added from the page. The form is controlled and validated, and every change (add, toggle, delete) goes to the API before it shows up in the list.


## Stage 7 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | controlled form: value + onChange on every field | [ComponentForm.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/9095ec0fbeb5a42792d1d07ba55f9187c4e44b8e/frontend/src/components/ComponentForm.jsx#L54-L67 | read |
| S7-R2 | empty title shows an error, nothing is sent | [ComponentForm.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/9095ec0fbeb5a42792d1d07ba55f9187c4e44b8e/frontend/src/components/ComponentForm.jsx#L20-L29 | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/9095ec0fbeb5a42792d1d07ba55f9187c4e44b8e/frontend/src/App.jsx#L38-L41, [api.js] https://github.com/teodor-05/embedded-lab-manager/blob/9095ec0fbeb5a42792d1d07ba55f9187c4e44b8e/frontend/src/api.js#L20-L22 | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/9095ec0fbeb5a42792d1d07ba55f9187c4e44b8e/frontend/src/App.jsx#L43-L60 | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [ComponentForm.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/9095ec0fbeb5a42792d1d07ba55f9187c4e44b8e/frontend/src/components/ComponentForm.jsx#L95-L97 | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json] https://github.com/teodor-05/embedded-lab-manager/blob/9095ec0fbeb5a42792d1d07ba55f9187c4e44b8e/tw.json#L1-L6, [ComponentCard.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/9095ec0fbeb5a42792d1d07ba55f9187c4e44b8e/frontend/src/components/ComponentCard.jsx#L10 | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md] https://github.com/teodor-05/embedded-lab-manager/blob/9095ec0fbeb5a42792d1d07ba55f9187c4e44b8e/README.md?plain=1#L140-L141, [ai-log/etapa-07.md] https://github.com/teodor-05/embedded-lab-manager/blob/9095ec0fbeb5a42792d1d07ba55f9187c4e44b8e/ai-log/etapa-07.md?plain=1#L1-L26 | read |
| S7-R8 | commit "Stage 7" pushed | [Commit Link] https://github.com/teodor-05/embedded-lab-manager/commit/9095ec0fbeb5a42792d1d07ba55f9187c4e44b8e | commit history |


## Stage 8: routing and detail page
Three pages behind React Router: the list, a detail page at `/components/:id`, and an about page, plus a 404 page. Component styles moved to CSS Modules.


## Stage 8 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S8-R1 | header navigation changes page without reload | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/App.jsx#L11, [Layout.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/components/Layout.jsx#L14-L17 | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [ComponentCard.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/components/ComponentCard.jsx#L21-L23, [ComponentDetailPage.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/pages/ComponentDetailPage.jsx#L13-L14 | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [ComponentDetailPage.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/pages/ComponentDetailPage.jsx#L35-L42 | refresh /components/1, open /components/999 |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/App.jsx#L15, [NotFoundPage.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/pages/NotFoundPage.jsx#L5-L9 | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | [src/components] https://github.com/teodor-05/embedded-lab-manager/tree/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/components, [src/pages] https://github.com/teodor-05/embedded-lab-manager/tree/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/pages, [index.css] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/index.css | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /<resource>/:id | [Layout.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/components/Layout.jsx#L14, [ComponentCard.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/components/ComponentCard.jsx#L21, [ComponentDetailPage.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/pages/ComponentDetailPage.jsx#L45, [NotFoundPage.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/frontend/src/pages/NotFoundPage.jsx#L5 | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/README.md?plain=1#L158-L159, [ai-log/etapa-08.md] https://github.com/teodor-05/embedded-lab-manager/blob/058b1a5f564b1503c4c9e58d1911e3f2489b89c2/ai-log/etapa-08.md?plain=1#L1-L26 | read |
| S8-R8 | commit "Stage 8" pushed | [Commit Link] https://github.com/teodor-05/embedded-lab-manager/commit/058b1a5f564b1503c4c9e58d1911e3f2489b89c2 | commit history |


## Stage 9: own backend
json-server is gone. The API is an Express server in backend/, with REST routes, server side validation and CORS. Data is still kept in memory and resets on restart.

## How to run
bash
cd backend && npm install && npm run dev
cd frontend && npm install && npm run dev

## Stage 9 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [package.json] https://github.com/teodor-05/embedded-lab-manager/blob/32bf7925b4509dd0c76574f5cef32de87c5ea524/backend/package.json#L9, [server.js] https://github.com/teodor-05/embedded-lab-manager/blob/32bf7925b4509dd0c76574f5cef32de87c5ea524/backend/src/server.js#L5-L7 | run it, open /health |
| S9-R2 | all five routes answer with the right codes | [components.js] https://github.com/teodor-05/embedded-lab-manager/blob/32bf7925b4509dd0c76574f5cef32de87c5ea524/backend/src/routes/components.js#L29-L69 | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [validation.js] https://github.com/teodor-05/embedded-lab-manager/blob/32bf7925b4509dd0c76574f5cef32de87c5ea524/backend/src/validation.js#L4-L46 | POST with empty title |
| S9-R4 | React app works with json-server removed | [frontend/package.json] https://github.com/teodor-05/embedded-lab-manager/blob/32bf7925b4509dd0c76574f5cef32de87c5ea524/frontend/package.json#L6-L11, [api.js] https://github.com/teodor-05/embedded-lab-manager/blob/32bf7925b4509dd0c76574f5cef32de87c5ea524/frontend/src/api.js#L9-L12 | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [app.js] https://github.com/teodor-05/embedded-lab-manager/blob/32bf7925b4509dd0c76574f5cef32de87c5ea524/backend/src/app.js#L7 | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md] https://github.com/teodor-05/embedded-lab-manager/blob/32bf7925b4509dd0c76574f5cef32de87c5ea524/README.md?plain=1#L176-L193, [ai-log/etapa-09.md] https://github.com/teodor-05/embedded-lab-manager/blob/32bf7925b4509dd0c76574f5cef32de87c5ea524/ai-log/etapa-09.md?plain=1#L1-L26 | read |
| S9-R7 | commit "Stage 9" pushed | [Commit Link] https://github.com/teodor-05/embedded-lab-manager/commit/32bf7925b4509dd0c76574f5cef32de87c5ea524 | commit history |


## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables, with foreign keys, parameterized queries, and a JOIN that brings the project name with every component. Editing is done on the detail page.

bash
cp .env.example .env
docker compose up -d


## Stage 10 Checklist
| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S10-R1 | three tables with primary and foreign keys | [schema.sql] https://github.com/teodor-05/embedded-lab-manager/blob/345d15c2d40dd455b6c031ea9f12d4fdc4089e19/database/schema.sql#L24-L37 | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml] https://github.com/teodor-05/embedded-lab-manager/blob/345d15c2d40dd455b6c031ea9f12d4fdc4089e19/docker-compose.yml#L13-L15 | restart, refresh |
| S10-R3 | list shows the category name via JOIN | [components.js] https://github.com/teodor-05/embedded-lab-manager/blob/345d15c2d40dd455b6c031ea9f12d4fdc4089e19/backend/src/routes/components.js#L8-L13 | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [ComponentDetailPage.jsx] https://github.com/teodor-05/embedded-lab-manager/blob/345d15c2d40dd455b6c031ea9f12d4fdc4089e19/frontend/src/pages/ComponentDetailPage.jsx#L104-L111 | try each |
| S10-R5 | no SQL built from client values | [components.js] https://github.com/teodor-05/embedded-lab-manager/blob/345d15c2d40dd455b6c031ea9f12d4fdc4089e19/backend/src/routes/components.js#L60-L63 | search for `${` in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore] https://github.com/teodor-05/embedded-lab-manager/blob/345d15c2d40dd455b6c031ea9f12d4fdc4089e19/.gitignore#L1, [backend/.env.example] https://github.com/teodor-05/embedded-lab-manager/blob/345d15c2d40dd455b6c031ea9f12d4fdc4089e19/backend/.env.example#L5 | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml] https://github.com/teodor-05/embedded-lab-manager/blob/345d15c2d40dd455b6c031ea9f12d4fdc4089e19/docker-compose.yml#L1-L3 | run both |
| S10-R8 | README Stage 10 section + AI log | [README.md] https://github.com/teodor-05/embedded-lab-manager/blob/345d15c2d40dd455b6c031ea9f12d4fdc4089e19/README.md?plain=1#L197-L202, [ai-log/etapa-10.md] https://github.com/teodor-05/embedded-lab-manager/blob/345d15c2d40dd455b6c031ea9f12d4fdc4089e19/ai-log/etapa-10.md?plain=1#L1-L26 | read |
| S10-R9 | commit "Stage 10" pushed | [Commit link] https://github.com/teodor-05/embedded-lab-manager/commit/345d15c2d40dd455b6c031ea9f12d4fdc4089e19 | commit history |



## Stage 11: authentication

Register and login with hashed passwords (bcrypt) and JWT. Every component belongs to a user, and the user id always comes from the token (`req.user.id`), never from the request body. Demo accounts: `ana@embeddedlab.local` and `bogdan@embeddedlab.local`, password `parola123`.


### Stage 11 Checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [backend/src/routes/auth.js#L26-L54] https://github.com/teodor-05/embedded-lab-manager/blob/647b0a4b1e306adec53e9742ad96d637cb626f50/backend/src/routes/auth.js#L26-L37 | `SELECT parola_hash FROM users` |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [backend/src/routes/auth.js#L57-L74] https://github.com/teodor-05/embedded-lab-manager/blob/647b0a4b1e306adec53e9742ad96d637cb626f50/backend/src/routes/auth.js#L57-L64 | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [backend/src/app.js#L18] https://github.com/teodor-05/embedded-lab-manager/blob/647b0a4b1e306adec53e9742ad96d637cb626f50/backend/src/app.js#L18, [backend/src/middleware/auth.js] https://github.com/teodor-05/embedded-lab-manager/blob/647b0a4b1e306adec53e9742ad96d637cb626f50/backend/src/middleware/auth.js#L1-L20 | `curl` without header |
| S11-R4 | two users see different lists | [backend/src/routes/components.js] https://github.com/teodor-05/embedded-lab-manager/blob/647b0a4b1e306adec53e9742ad96d637cb626f50/backend/src/routes/components.js#L49-L52 (`req.user.id`) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [backend/src/routes/components.js#L35-L47] https://github.com/teodor-05/embedded-lab-manager/blob/647b0a4b1e306adec53e9742ad96d637cb626f50/backend/src/routes/components.js#L35-L40 (`loadComponent`) | `curl` with Ana's token on Bogdan's id |
| S11-R6 | `user_id` comes only from `req.user.id` | [backend/src/routes/components.js] https://github.com/teodor-05/embedded-lab-manager/blob/647b0a4b1e306adec53e9742ad96d637cb626f50/backend/src/routes/components.js#L1-L110 | search for `DEMO_USER_ID`, `req.body.user_id` |
| S11-R7 | refresh keeps the session, logout closes it | [frontend/src/auth/AuthContext.jsx#L10-L27] https://github.com/teodor-05/embedded-lab-manager/blob/647b0a4b1e306adec53e9742ad96d637cb626f50/frontend/src/auth/AuthContext.jsx#L10-L25 | refresh, then `Iesire` |
| S11-R8 | README Stage 11 section + AI log | [README.md] https://github.com/teodor-05/embedded-lab-manager/blob/647b0a4b1e306adec53e9742ad96d637cb626f50/README.md?plain=1#L1-L238, [ai-log/etapa-11.md] https://github.com/teodor-05/embedded-lab-manager/blob/647b0a4b1e306adec53e9742ad96d637cb626f50/ai-log/etapa-11.md?plain=1#L1-L13 | read |
| S11-R9 | commit "Stage 11" pushed | [Stage 11: authentication with JWT] https://github.com/teodor-05/embedded-lab-manager/commit/647b0a4b1e306adec53e9742ad96d637cb626f50 | commit history |