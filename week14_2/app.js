/* Week 14.2 interactive lab.
   The route panel talks to a real local Node server when this page is opened from
   localhost; on GitHub Pages it shows a clearly labelled preview of the expected
   response instead of pretending the server is running. The grades calculator is
   the same live table as the Node challenge, with JSON downloads. */
(function () {
  "use strict";

  var SERVER_ORIGIN = "http://127.0.0.1:3000";
  var routeButtons = Array.prototype.slice.call(document.querySelectorAll(".w142-route"));
  var responseLabel = document.getElementById("response-label");
  var responseBox = document.getElementById("response-box");
  var statusDot = document.getElementById("status-dot");
  var statusCode = document.getElementById("status-code");
  var statusText = document.getElementById("status-text");
  var originLabel = document.getElementById("server-origin-label");

  if (originLabel) originLabel.textContent = SERVER_ORIGIN;

  function isLocalPage() {
    return (
      window.location.protocol === "file:" ||
      ["localhost", "127.0.0.1", "::1", ""].indexOf(window.location.hostname) !== -1
    );
  }

  async function previewFor(path) {
    if (path === "/") {
      return { status: 200, text: "Welcome" };
    }
    if (path === "/time") {
      return {
        status: 200,
        text: JSON.stringify({ time: new Date().toISOString() }, null, 2)
      };
    }
    if (path === "/data") {
      try {
        var res = await fetch("node-lab/data.json", { cache: "no-store" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        return { status: 200, text: JSON.stringify(await res.json(), null, 2) };
      } catch (error) {
        return {
          status: 500,
          text: JSON.stringify({ error: "Could not load node-lab/data.json." }, null, 2)
        };
      }
    }
    return {
      status: 404,
      text: JSON.stringify({ error: "Route not found: " + path }, null, 2)
    };
  }

  function showPreview(path, reason) {
    previewFor(path).then(function (preview) {
      statusDot.className = "w142-dot is-preview";
      statusCode.textContent = preview.status + " · preview";
      statusText.textContent = reason;
      responseBox.textContent = preview.text;
    });
  }

  async function runRoute(path, label) {
    responseLabel.textContent = "GET " + path;
    statusDot.className = "w142-dot";
    statusCode.textContent = "Loading…";
    statusText.textContent = "Requesting " + SERVER_ORIGIN + path;
    responseBox.textContent = "Loading…";

    // A page served over https cannot reach a local http server in every browser,
    // and GitHub Pages can never reach the visitor's computer. Preview immediately.
    if (!isLocalPage()) {
      showPreview(
        path,
        "GitHub Pages cannot reach your computer — expected response shown. Run the page locally for the real request."
      );
      return;
    }

    var controller = new AbortController();
    var timer = setTimeout(function () {
      controller.abort();
    }, 4000);

    try {
      var res = await fetch(SERVER_ORIGIN + path, { signal: controller.signal });
      var text = await res.text();
      var body = text;
      try {
        body = JSON.stringify(JSON.parse(text), null, 2);
      } catch (ignore) {
        /* plain text: keep it as it arrived */
      }
      clearTimeout(timer);
      statusDot.className = "w142-dot " + (res.ok ? "is-ok" : "is-err");
      statusCode.textContent = String(res.status);
      statusText.textContent = res.ok
        ? label + " — response received"
        : "Error response (" + res.status + ")";
      responseBox.textContent = body;
    } catch (error) {
      clearTimeout(timer);
      showPreview(
        path,
        "Could not reach the Node server — offline preview shown. Start it with: cd week14_2 && npm run start"
      );
    }
  }

  if (routeButtons.length) {
    routeButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        routeButtons.forEach(function (item) {
          item.classList.remove("is-active");
        });
        button.classList.add("is-active");
        runRoute(button.dataset.path, button.dataset.label || button.dataset.path);
      });
    });
    runRoute("/", "Welcome");
  }

  /* --------------------------------------------------------------- grades */
  var sampleStudents = [
    { name: "Xasanov Elbek", scores: [92, 88, 95] },
    { name: "Student 02", scores: [78, 83, 81] },
    { name: "Student 03", scores: [89, 94, 91] },
    { name: "Student 04", scores: [68, 72, 65] },
    { name: "Student 05", scores: [55, 61, 58] }
  ];

  var studentsBody = document.getElementById("students-body");
  var resultsBody = document.getElementById("results-body");

  if (studentsBody && resultsBody) {
    var students = JSON.parse(JSON.stringify(sampleStudents));

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function gradeFor(average) {
      if (average >= 90) return "A";
      if (average >= 80) return "B";
      if (average >= 70) return "C";
      if (average >= 60) return "D";
      return "F";
    }

    function renderStudents() {
      studentsBody.innerHTML = students
        .map(function (student, index) {
          return (
            "<tr>" +
            "<td>" + (index + 1) + "</td>" +
            '<td><input class="w142-cell is-name" data-i="' + index + '" data-field="name" value="' + escapeHtml(student.name) + '" aria-label="Name for student ' + (index + 1) + '" /></td>' +
            '<td><input class="w142-cell is-num" data-i="' + index + '" data-field="s0" type="number" min="0" max="100" value="' + student.scores[0] + '" aria-label="Score 1 for student ' + (index + 1) + '" /></td>' +
            '<td><input class="w142-cell is-num" data-i="' + index + '" data-field="s1" type="number" min="0" max="100" value="' + student.scores[1] + '" aria-label="Score 2 for student ' + (index + 1) + '" /></td>' +
            '<td><input class="w142-cell is-num" data-i="' + index + '" data-field="s2" type="number" min="0" max="100" value="' + student.scores[2] + '" aria-label="Score 3 for student ' + (index + 1) + '" /></td>' +
            "</tr>"
          );
        })
        .join("");

      Array.prototype.forEach.call(studentsBody.querySelectorAll("input"), function (input) {
        input.addEventListener("input", function (event) {
          var index = Number(event.target.dataset.i);
          var field = event.target.dataset.field;
          if (field === "name") {
            students[index].name = event.target.value;
          } else {
            var scoreIndex = Number(field.slice(1));
            var value = event.target.value === "" ? 0 : Number(event.target.value);
            students[index].scores[scoreIndex] = Number.isFinite(value) ? value : 0;
          }
          renderResults();
        });
      });
    }

    function calculate() {
      var results = students.map(function (student) {
        var scores = student.scores.map(function (score) {
          return Number(score) || 0;
        });
        var average = scores.reduce(function (sum, score) {
          return sum + score;
        }, 0) / 3;
        return {
          name: (student.name || "").trim() || "Unnamed",
          average: Number(average.toFixed(2)),
          grade: gradeFor(average)
        };
      });
      var classAverage = results.length
        ? Number(
            (
              results.reduce(function (sum, result) {
                return sum + result.average;
              }, 0) / results.length
            ).toFixed(2)
          )
        : 0;
      var passing = results.filter(function (result) {
        return result.grade !== "F";
      }).length;
      var gradeCounts = { A: 0, B: 0, C: 0, D: 0, F: 0 };
      results.forEach(function (result) {
        gradeCounts[result.grade] += 1;
      });
      return { results: results, classAverage: classAverage, passing: passing, gradeCounts: gradeCounts };
    }

    function renderResults() {
      var report = calculate();
      document.getElementById("stat-students").textContent = String(report.results.length);
      document.getElementById("stat-average").textContent = String(report.classAverage);
      document.getElementById("stat-passing").textContent = String(report.passing);

      resultsBody.innerHTML = report.results
        .map(function (result) {
          return (
            "<tr>" +
            "<td>" + escapeHtml(result.name) + "</td>" +
            "<td>" + result.average.toFixed(2) + "</td>" +
            '<td><span class="w142-grade is-' + result.grade.toLowerCase() + '">' + result.grade + "</span></td>" +
            "</tr>"
          );
        })
        .join("");
    }

    function downloadJson(filename, data) {
      var blob = new Blob([JSON.stringify(data, null, 2) + "\n"], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }

    var downloadStudents = document.getElementById("download-students");
    var downloadGrades = document.getElementById("download-grades");
    var resetSample = document.getElementById("reset-sample");

    if (downloadStudents) {
      downloadStudents.addEventListener("click", function () {
        var clean = students.map(function (student) {
          return {
            name: student.name,
            scores: student.scores.map(function (score) {
              return Number(score) || 0;
            })
          };
        });
        downloadJson("students.json", clean);
      });
    }

    if (downloadGrades) {
      downloadGrades.addEventListener("click", function () {
        var report = calculate();
        downloadJson("grades.json", {
          students: report.results,
          classAverage: report.classAverage,
          gradeCounts: report.gradeCounts
        });
      });
    }

    if (resetSample) {
      resetSample.addEventListener("click", function () {
        students = JSON.parse(JSON.stringify(sampleStudents));
        renderStudents();
        renderResults();
      });
    }

    renderStudents();
    renderResults();
  }
})();
