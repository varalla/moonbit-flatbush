#!/usr/bin/env node
// One-shot helper: append the moonbitlang/core (Apache-2.0) section to
// THIRD_PARTY_NOTICES.md by extracting the verbatim license + NOTICE text
// from the sibling project moonbit-supercluster (already reviewed/published),
// so no manual transcription errors are possible.
'use strict';
const fs = require('fs');
const path = require('path');

const SRC = 'C:/Users/Admin/Desktop/前端项目/moonbit-supercluster/THIRD_PARTY_NOTICES.md';
const DST = path.join(__dirname, '..', '..', 'THIRD_PARTY_NOTICES.md');

const MARK = 'License text (verbatim from https://github.com/moonbitlang/core/blob/main/LICENSE):';
const src = fs.readFileSync(SRC, 'utf8');
const idx = src.indexOf(MARK);
if (idx < 0) { console.error('marker not found in source'); process.exit(1); }
const verbatim = src.slice(idx); // license text + upstream NOTICE, to EOF

const intro = `

## 2. moonbitlang/core (Apache-2.0)

- Upstream: https://github.com/moonbitlang/core
- SPDX: Apache-2.0
- Bundled material in this repo:
  - \`web-demo/mbapi.js\` — the browser demo artifact built by
    \`moon build --target js web-demo/mbapi\`. The MoonBit JS backend links
    the used parts of the MoonBit standard library moonbitlang/core
    (including string builders and numeric formatting) into this
    single-file artifact, which is distributed in this repository.
- Toolchain: moon 0.1.20261207 (the standard library is provided by the
  toolchain; no separate moon.lock entry).
- Apache-2.0 compliance: the full license text is reproduced verbatim
  below, and the upstream NOTICE file content is reproduced verbatim
  beneath it (Apache-2.0 §4(d) permits embedding the NOTICE content in a
  NOTICES file distributed with the derivative work). This file is
  distributed with the repository containing \`web-demo/mbapi.js\`, and the
  artifact itself carries an attribution header pointing here.

`;

const dst = fs.readFileSync(DST, 'utf8');
if (dst.includes(MARK)) { console.log('already present, skipped'); process.exit(0); }
fs.writeFileSync(DST, dst + intro + verbatim, 'utf8');
console.log('appended Apache-2.0 section to', DST);
