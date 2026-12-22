export function parseCsvLine(line) {
  const cells = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

export function parseCsvText(csvText) {
  const lines = String(csvText || '')
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return { headers: [], rows: [] };
  }

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase().trim());
  const rows = lines.slice(1).map((line, index) => {
    const values = parseCsvLine(line);
    const obj = { __line: index + 2 };
    headers.forEach((h, i) => {
      obj[h] = values[i] ?? '';
    });
    return obj;
  });

  return { headers, rows };
}

export function extractQuestionSlug(link, title) {
  const cleanLink = String(link || '').trim();
  const lcMatch = cleanLink.match(/leetcode\.com\/problems\/([^/?#]+)/i);
  if (lcMatch && lcMatch[1]) {
    return lcMatch[1].toLowerCase().replace(/\/+$/, '');
  }
  return String(title || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function isValidHttpUrl(value) {
  const s = String(value || '').trim();
  if (!s) return false;
  try {
    const u = new URL(s);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export function normalizeDifficulty(value) {
  const v = String(value || '').trim().toLowerCase();
  if (v === 'easy') return { difficulty: 'Easy', difficultyRank: 1 };
  if (v === 'medium') return { difficulty: 'Medium', difficultyRank: 2 };
  if (v === 'hard') return { difficulty: 'Hard', difficultyRank: 3 };
  return null;
}

export function normalizeTopicSlug(rawTopic, topicMap) {
  const key = String(rawTopic || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  if (topicMap.has(key)) return topicMap.get(key);
  return key;
}
