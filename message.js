// ITX 4112 Week 4 Lab: Serialization and format comparison
// Teams of 3: Partner C completes TODO 9 and TODO 10 in this file.
// Pairs: complete these together after Step 6 (extension).

const messageOutput = document.querySelector("#message-output");
const roundtripResult = document.querySelector("#roundtrip-result");

// Called by app.js when someone clicks "View JSON message" on a card.
function showJsonMessage(patient) {
  // TODO 9 — Serialize: convert the patient object into JSON text.
  //   Use JSON.stringify(patient, null, 2)  (the 2 adds indentation so it is readable).
  //   Then show it in the panel with messageOutput.textContent = message;
  const message = JSON.stringify(patient, null, 2);
  messageOutput.textContent = message;

  // TODO 10 — Deserialize: prove the message survives the round trip.
  //   Parse message back with JSON.parse(message) into a variable called received.
  //   If received.id === patient.id, set roundtripResult.textContent to
  //   "Round trip OK: " + received.id + " parsed back from JSON text."
  //   (A real receiving system would do this after the message travels over HTTP.)
  const received = JSON.parse(message);
  if (received.id === patient.id) {
    roundtripResult.textContent = "Round trip OK: " + received.id + " parsed back from JSON text.";
  }
}

// Provided: compares the size of the XML file (Week 3 format) and the JSON file.
async function compareFormats() {
  const sizeList = document.querySelector("#size-list");
  for (const file of ["patients.xml", "patients.json"]) {
    const item = document.createElement("li");
    try {
      const response = await fetch(file);
      if (!response.ok) throw new Error("HTTP " + response.status);
      const text = await response.text();
      item.textContent = file + ": " + text.length + " characters";
      if (file.endsWith(".json")) {
        // Same data with all indentation and line breaks removed (what most APIs send).
        const minified = JSON.stringify(JSON.parse(text));
        item.textContent += " (" + minified.length + " characters minified)";
      }
    } catch (error) {
      item.textContent = file + ": could not load (" + error.message + ")";
    }
    sizeList.append(item);
  }
}

compareFormats();
