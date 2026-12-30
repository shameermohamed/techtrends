import fs from 'fs';

const csv = fs.readFileSync('videos.csv', 'utf8');
const lines = csv.split(/\r?\n/).filter(Boolean);

// Simple CSV line parser handling quoted titles
function parseLine(line) {
  const result = [];
  let cur = '', inQuotes = false;
  for (let ch of line) {
    if (ch === '"') inQuotes = !inQuotes;
    else if (ch === ',' && !inQuotes) { result.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  result.push(cur.trim());
  return result;
}

const projects = [];

for (let i = 1; i < lines.length; i++) {
  const [id, title, publishTime, durationStr] = parseLine(lines[i]);
  if (!id || id === 'Total' || !title) continue;

  const duration = Number(durationStr) || 0;
  const isShort = duration <= 60 || /#shorts?/i.test(title);
  const t = title.toLowerCase();

  const categories = [];
  if (t.includes('arduino') && !t.includes('arduino iot')) categories.push('Arduino');
  if (t.includes('esp32') || t.includes('xiao') || t.includes('firebeetle')) categories.push('ESP32');
  if (t.includes('esp8266') || t.includes('nodemcu') || t.includes('wemos')) categories.push('ESP8266');
  if (t.includes('pico') || t.includes('rp2040') || t.includes('raspberry')) categories.push('Raspberry Pi Pico');
  if (t.includes('blynk')) categories.push('Blynk IoT');
  if (t.includes('arduino iot')) categories.push('Arduino IoT Cloud');
  if (categories.length === 0) categories.push('Arduino');

  projects.push({
    id: id.trim(),
    youtubeId: id.trim(),
    title,
    board: categories[0],
    categories,
    difficulty: isShort ? 'Quick Build' : 'Step-by-Step',
    isShort,
    publishDate: publishTime || '',
    description: `Watch the full ${isShort ? 'YouTube Short' : 'video tutorial'}: ${title}.`,
    parts: [`${categories[0]} Microcontroller`, 'Jumper Wires & Breadboard']
  });
}

const output = `export const categories = [
  "All",
  "Arduino",
  "ESP32",
  "ESP8266",
  "Raspberry Pi Pico",
  "Blynk IoT",
  "Arduino IoT Cloud"
];

export const projects = ${JSON.stringify(projects, null, 2)};
`;

fs.writeFileSync('src/data/projects.js', output);
console.log("Successfully imported " + projects.length + " videos into src/data/projects.js!");

