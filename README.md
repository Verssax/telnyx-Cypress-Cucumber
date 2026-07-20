# telnyx-cypress-cucumber

This is a project for web automation testing of the [Telnyx](https://telnyx.com/) website, built using **JavaScript**, **Cypress**, and **Cucumber** (BDD).

On the architecture side, the project follows the **Page Object Model (POM)** pattern. Each page (`main.page.js`, `contactUs.page.js`) extends a shared `base.page.js`, and locators are exposed as functions while action methods (fill, click, submit) live in the page classes. Reusable UI parts that appear across pages (like the navigation bar and footer) are extracted into their own components under `cypress/e2e/pages/components`. Test scenarios are written as Gherkin `.feature` files under `cypress/e2e/specs`, with step definitions under `cypress/support/step_definitions` acting as the glue between plain-language steps and the page objects — no test logic lives in the steps themselves. Test data is generated randomly per run using `@faker-js/faker`, and fixed valid values (form dropdown options, social link URLs) are kept in JSON fixtures instead of being duplicated across specs.

The suite is split across **two configs** instead of one: a desktop config (1920×1080) and a mobile config (430×932), living under `cypress/configs`. Scenarios that behave differently per viewport (e.g. the nav menu / "Explore the Stack" layers) are written as two separate, honestly-named scenarios tagged `@desktop` and `@mobile`, rather than one scenario branching internally on device — each config only picks up the scenarios tagged for it.

The project currently covers two areas:

- **Main page** — navigation menu across viewports (desktop + mobile), "Explore the Stack" interactive layers (wide layer view on desktop, accordion on mobile), AI model switching, AI chat message sending (empty/valid), Speech-to-Text options, use-case tab panels, and footer social icons.
- **Contact Us page** — empty-form validation and full valid-form submission with generated user data.

## Requirements

- [Node.js](https://nodejs.org/en/) version 18 or higher.
- npm (comes bundled with Node.js).
- Git, to clone the repository.

## Installing

These instructions will help you get the project running on your local machine.

1. Clone the repository:

```
git clone https://github.com/Verssax/telnyx-cypress-tests
```
> **Note** The project will be cloned into whichever folder your terminal is currently pointed at. Navigate to your desired location first using `cd`.

2. Navigate into the project folder and open it in your code editor of choice (e.g. Visual Studio Code).

3. Open a terminal in the project root and install all dependencies:

```
npm install
```

This installs `cypress`, `@badeball/cypress-cucumber-preprocessor`, `@bahmutov/cypress-esbuild-preprocessor`, `@faker-js/faker`, and `cypress-mochawesome-reporter`.

## How to run the tests

- Open Cypress in interactive mode (visible browser, test runner UI) at 1920×1080:

```
npm run cy:open:desktop
```

- Open Cypress in interactive mode at 430×932 (mobile):

```
npm run cy:open:mobile
```

- Run the desktop suite headless:

```
npm run cy:run:desktop
```

- Run the mobile suite headless:

```
npm run cy:run:mobile
```

- Run both suites headless, one after the other:

```
npm test
```

- Run a single feature file directly, against a given config:

```
npx cypress run --config-file cypress/configs/cypress.desktop.config.js --spec "cypress/e2e/specs/main.feature"
```

> **Note** Both configs point at the same `.feature` files under `cypress/e2e/specs`. Which scenarios actually run is controlled by Cucumber tags (`@desktop` / `@mobile`) set per config, not by separate spec files — see `cypress/configs/cypress.desktop.config.js` and `cypress.mobile.config.js`.

## How to generate the report

This project uses **cypress-mochawesome-reporter** for reporting, wired into each config in `cypress/configs`.

The report is generated automatically as part of a headless run — no separate build step is required.

1. Run the tests:

```
npm run cy:run:desktop
npm run cy:run:mobile
```

2. Open the generated HTML report:

```
open cypress/reports/desktop/index.html      # macOS
xdg-open cypress/reports/desktop/index.html  # Linux
start cypress/reports/desktop/index.html     # Windows
```

(swap `desktop` for `mobile` to view the mobile run's report)

The report includes pass/fail counts, per-test duration, and screenshots attached inline for any failed test.

## Project structure

```
├── cypress/
│   ├── configs/
│   │   ├── cypress.desktop.config.js   # 1920x1080, runs everything except @mobile
│   │   └── cypress.mobile.config.js    # 430x932, runs only @mobile scenarios
│   ├── e2e/
│   │   ├── fetures/
│   │   │   ├── main.feature
│   │   │   └── contactUs.feature
│   │   │   └── integrations.feature
│   │   └── pages/
│   │       ├── base.page.js
│   │       ├── main.page.js
│   │       ├── integrations.page.js
│   │       ├── contactUs.page.js
│   │       └── components/
│   │           ├── navBar.js
│   │           └── footer.js
│   ├── helper/
│   │   ├── userGenerator.js
│   │   └── utils.js
│   ├── fixtures/
│   │   ├── contactForm.json
│   │   └── socialLinks.json
│   ├── support/
│   │   ├── step_definitions/
│   │   │   ├── main.steps.js
│   │   │   └── contactUs.steps.js
│   │   └── e2e.js
│   └── reports/          # generated, not committed
├── .cypress-cucumber-preprocessorrc.json
├── package.json
└── README.md
```

## Built with

- [Cypress](https://www.cypress.io/) — end-to-end testing framework.
- [Cucumber](https://cucumber.io/) via [@badeball/cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor) — Gherkin/BDD support.
- [@faker-js/faker](https://fakerjs.dev/) — random test data generation.
- [cypress-mochawesome-reporter](https://github.com/LironEr/cypress-mochawesome-reporter) — test reporting.
