export function buildRevisionMarkdown(card, note = '') {
  const rc = card?.revisionCard || {};
  const sections = card?.lesson?.sections || [];
  const questions = card?.questions || [];
  const lines = [];

  lines.push(`# The DSA Gazette — Issue No. ${String(card.order || 1).padStart(2, '0')}: ${card.title}`);
  lines.push(`**Stage:** ${card.stage}  `);
  lines.push(`**Tagline:** ${card.shortTagline || ''}`);
  lines.push('');

  lines.push('## Key Idea');
  lines.push(rc.keyIdea || '');
  lines.push('');

  lines.push('## Pattern to Spot');
  lines.push(rc.patternToSpot || '');
  lines.push('');

  if (rc.cppExample) {
    lines.push('## C++ Field Example');
    lines.push('```cpp');
    lines.push(rc.cppExample);
    lines.push('```');
    lines.push('');
  }

  if (rc.commonMistakes?.length) {
    lines.push('## Common Mistakes');
    rc.commonMistakes.forEach((m) => lines.push(`- ${m}`));
    lines.push('');
  }

  if (rc.whyLearning) {
    lines.push('## Why Am I Learning This?');
    lines.push(rc.whyLearning);
    lines.push('');
  }

  if (sections.length) {
    lines.push('---');
    lines.push('## Complete Topic Notes & Subtopics');
    if (card.lesson?.introSummary) {
      lines.push('');
      lines.push(card.lesson.introSummary);
    }
    sections.forEach((sec) => {
      lines.push('');
      lines.push(`### ${sec.heading}`);
      lines.push(sec.body || '');
      if (sec.codeCpp) {
        lines.push('');
        lines.push('```cpp');
        lines.push(sec.codeCpp);
        lines.push('```');
      }
    });
    lines.push('');
  }

  if (questions.length) {
    lines.push('---');
    lines.push('## Practice LeetCode Problems');
    lines.push('');
    lines.push('| # | Problem | Difficulty | Acceptance | Link |');
    lines.push('| - | ------- | ---------- | ---------- | ---- |');
    questions.forEach((q, idx) => {
      lines.push(
        `| ${idx + 1} | ${q.title} | ${q.difficulty} | ${q.acceptanceRate}% | ${q.leetcodeUrl} |`
      );
    });
    lines.push('');
  }

  if (note) {
    lines.push('---');
    lines.push("## Reader's Note (What I Learned)");
    lines.push(note);
    lines.push('');
  }

  return lines.join('\n');
}

export function downloadMarkdownFile(filename, content) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
