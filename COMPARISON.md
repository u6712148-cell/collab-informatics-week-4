# XML vs JSON Comparison (Week 3 vs Week 4)

**Team:** Thu Kha Thun (6712148), working solo (Partner A, B and C roles)

Both files hold the same two fictional patients: P-101 (Amina Noor) and P-102 (Melaine Harrison).

## 1. Which file is bigger?

From the "XML vs JSON size" panel on the live site:

| File | Characters |
| --- | --- |
| `patients.xml` | 912 |
| `patients.json` (indented) | 948 |
| `patients.json` (minified) | 595 |

The indented JSON is slightly larger than the XML because of the spaces used for readability. Once minified (what an API normally sends), JSON is about 35% smaller than XML, because it has no closing tags: `"ward": "Emergency"` instead of `<ward>Emergency</ward>`.

## 2. How is the special character `&` written?

- XML: `Sepsis &amp; dehydration` — `&` is reserved in XML, so it must be escaped as `&amp;`.
- JSON: `"Sepsis & dehydration"` — `&` is an ordinary character inside a JSON string. JSON only needs to escape `"` and `\` (and control characters).

## 3. How is a list (the allergies) represented?

- XML has no built-in array, so we repeat a child element: `<allergies><allergy>penicillin</allergy><allergy>latex</allergy></allergies>`, and an empty list is `<allergies/>`.
- JSON has a real array type: `"allergies": ["penicillin", "latex"]`, and an empty list is `[]`. The browser gets a JavaScript array directly and can use `.length` and `.join()`.

## 4. How are data types handled?

- In XML everything is text: `<observation code="HR" unit="bpm">118</observation>` gives the string `"118"`, which the program must convert itself.
- In JSON, `118` and `39.1` are numbers, `"critical"` is a string, and `true`/`false`/`null` exist as their own types. `JSON.parse()` gives back numbers that can be used in maths straight away.

## 5. Full path to one nested value

After `const clinic = JSON.parse(jsonText).clinic;`:

- Thu Kha Thun: `clinic.patients[0].contact.phone` → `"555-0142"`
- (other example) `clinic.patients[1].contact.preferredLanguage` → `"English"`
- (other example) `clinic.patients[0].observations[1].value` → `39.1`

In XML the same phone number needs a DOM query such as `xml.querySelector('patient[id="P-101"] contact phone').textContent`.

## 6. Which format would you choose, and when?

For the clinic board in the browser, **JSON** is the better choice: it is smaller when minified, `JSON.parse()` turns it straight into JavaScript objects and arrays, numbers keep their type, and nested values are reached with simple dot and bracket paths. This is why most web APIs exchange JSON.

**XML** is still useful when documents need attributes, mixed text and markup, namespaces, or strict validation with a schema (XSD). It is also still used by many older healthcare systems (for example HL7 v2/v3 and CDA documents). JSON has no comments and no built-in schema, so we must check it carefully (the malformed trailing-comma test in Step 6 showed that one extra comma breaks the whole file).
