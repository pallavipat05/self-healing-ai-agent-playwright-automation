const express = require("express");
const fs = require("fs");
const { exec } = require("child_process");

const app = express();

app.use(express.json());

app.post("/write-test", (req, res) => {

  const code = req.body.code;

  if (!code) {
    return res.status(400).send("No test code provided");
  }

  const testPath = "tests/generated.spec.js";

  fs.writeFileSync(testPath, code);

  console.log("Test saved to:", testPath);

  exec("npx playwright test", (error, stdout, stderr) => {

    if (error) {
      return res.send({
        status: "failed",
        logs: stderr
      });
    }

    res.send({
      status: "passed",
      logs: stdout
    });

  });

});

app.listen(3001, () => {
  console.log("Playwright runner running on port 3001");
});
