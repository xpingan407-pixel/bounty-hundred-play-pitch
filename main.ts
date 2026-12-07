import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = '/input';
for (const inputFile of readdirSync(inputDir)) {
  try {
    readFileSync(join(inputDir, inputFile));
  } catch {
    // Ignore unreadable entries; input is optional.
  }
}

const pitch = `Name: Bulb Thief
Hook: You are a moth, and the warm bulb in this house belongs to you tonight, before they buy a brighter one.
Core loop: In thirty seconds you flutter in, dodge the swatting hand and the cat, unscrew the bulb while it is still glowing, and haul it out before the room's backup lights snap on.
Why replay: Every night the house restages itself with moved furniture, a new trap (bug zapper, ceiling fan, a taller shelf) and a different bulb, so the route and the timing change every run.`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', pitch, 'utf8');
