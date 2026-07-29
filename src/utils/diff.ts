import { diffLines } from 'diff';
import type { Change } from 'diff';

export type DiffLine = {
  type: 'added' | 'removed' | 'unchanged';
  content: string;
  lineNumber: { old?: number; new?: number };
};

export function computeDiff(oldText: string, newText: string): DiffLine[] {
  const changes: Change[] = diffLines(oldText, newText);
  const result: DiffLine[] = [];
  let oldLineNum = 1;
  let newLineNum = 1;

  for (const change of changes) {
    const lines = change.value.replace(/\n$/, '').split('\n');

    for (const line of lines) {
      if (change.added) {
        result.push({
          type: 'added',
          content: line,
          lineNumber: { new: newLineNum++ },
        });
      } else if (change.removed) {
        result.push({
          type: 'removed',
          content: line,
          lineNumber: { old: oldLineNum++ },
        });
      } else {
        result.push({
          type: 'unchanged',
          content: line,
          lineNumber: { old: oldLineNum++, new: newLineNum++ },
        });
      }
    }
  }

  return result;
}