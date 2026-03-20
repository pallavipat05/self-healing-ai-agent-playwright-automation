# AI Playwright Self-Healing Test Agent

This project demonstrates a **self-healing QA automation workflow** using:

* **n8n** – workflow automation
* **Playwright** – browser automation testing
* **Node.js + Express** – a runner service that executes tests
* **AI-generated Playwright tests**

The system automatically:

1. Generates Playwright test code using AI
2. Saves the test
3. Runs the test automatically
4. Returns logs back to the workflow
5. Allows the AI to repair failing tests

This creates a **self-healing automated testing system**.

## Quick Start

1. Clone the repository

git clone https://github.com/palpat07/ai-playwright-test-agent.git

2. Navigate to project

cd ai-playwright-test-agent

3. Install dependencies

npm install

4. Install Playwright browsers

npx playwright install

5. Start runner

node runner/playwright-runner.js


# Project Architecture

The system works in the following flow:

n8n Workflow
      ↓
Generate Playwright Test (AI)
      ↓
Send Test Code to Runner API
      ↓
Runner Saves Test File
      ↓
Playwright Executes Test
      ↓
Logs Returned to n8n
      ↓
AI Fixes Failed Tests

# Project Folder Structure

ai-playwright-test-agent
│
├── workflows
│   └── self-healing-playwright-agent.json
│
├── tests
│   └── login.spec.js
│
├── runner
│   └── playwright-runner.js
│
├── README.md
└── .gitignore

Explanation:

**workflows/**
Contains the n8n workflow responsible for generating and repairing tests.

**tests/**
Contains Playwright test files.

**runner/**
Contains the Playwright execution server.

# Step 1 — Download the Repository

From GitHub:

1. Click **Code**
2. Click **Download ZIP**
3. Extract the folder

You will now have a local folder:

ai-playwright-test-agent

# Step 2 — Open the Project in VS Code

Open the folder in Visual Studio Code.

Steps:

1. Open VS Code
2. Click **File → Open Folder**
3. Select the project folder

ai-playwright-test-agent
```

Now open a terminal:

```
Terminal → New Terminal
```

The terminal should show something like:

```
ai-playwright-test-agent %
```

This means you are inside the correct project folder.

---

# Step 3 — Initialize the Node Project

Run the following command in the terminal:

```
npm init -y
```

What happens here:

• A `package.json` file is created
• This file manages dependencies for the project
• Node now recognizes this folder as a Node.js project

After running the command, your project will look like:

```
ai-playwright-test-agent
│
├── package.json
├── workflows
├── tests
├── runner
```

---

# Step 4 — Install Required Dependencies

Run:

```
npm install express playwright
```

What happens during this step:

• Node downloads required packages
• A folder called **node_modules** is created
• A file called **package-lock.json** is generated

These packages provide:

**Express**

A lightweight server used to receive test code from n8n.

**Playwright**

Browser automation framework used to run tests.

Your project will now include:

```
node_modules
package-lock.json
```

---

# Step 5 — Install Playwright Browsers

Run:

```
npx playwright install
```

What happens here:

Playwright installs the required browsers:

* Chromium
* Firefox
* WebKit

These browsers are required to execute automated tests.

---

# Step 6 — Start the Playwright Runner

Run:

```
node runner/playwright-runner.js
```

What happens now:

1. A small Express server starts
2. The server listens on **port 3001**
3. It waits for test code from n8n

You should see this message:

```
Playwright runner running on port 3001
```

This means the test execution service is active.

---

# Step 7 — How n8n Connects to the Runner

Inside the n8n workflow, an HTTP request is sent to:

```
POST http://localhost:3001/write-test
```

The request body contains:

```
{
  "code": "Playwright test code"
}
```

When the runner receives this request:

1. The test code is saved into

```
tests/generated.spec.js
```

2. Playwright runs the test automatically

```
npx playwright test
```

3. Test results are returned back to n8n.

---

# Step 8 — What Happens When a Test Runs

Example execution process:

```
AI generates Playwright test
        ↓
Test sent to runner
        ↓
Runner saves test file
        ↓
Playwright executes test
        ↓
Test logs returned
        ↓
If failed → AI repairs test
```

This enables **automatic test healing**.

---

# Example Playwright Test

Example test inside the tests folder:

```
tests/login.spec.js
```

Example content:

```
import { test, expect } from '@playwright/test';

test('login test', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/login');

  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');

  await page.click('button[type="submit"]');

  await expect(page.locator('#flash')).toBeVisible();

});
```

This test performs a login and verifies a success message.

---

# Running Playwright Tests Manually

You can also run tests manually using:

```
npx playwright test
```

This will execute all tests inside the `tests` folder.

---

# Stopping the Runner

To stop the server:

Press:

```
CTRL + C
```

in the terminal.

---

# Future Improvements

Possible improvements for this project:

• Add **GitHub Actions CI pipeline**
• Add **automatic test retries**
• Add **AI-based locator repair**
• Add **test reporting dashboards**

---

# Technologies Used

* Node.js
* Express
* Playwright
* n8n
* AI-generated test automation

---

# Purpose of This Project

This project demonstrates how AI can be used to:

• Generate automated tests
• Detect failures
• Automatically repair broken tests

This approach helps build **self-healing QA automation systems**.

---
