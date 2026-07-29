export async function importMarkdownFiles(): Promise<Array<{ name: string; content: string }>> {
  if ('showOpenFilePicker' in window) {
    const handles = await (window as Window & { showOpenFilePicker: (options: unknown) => Promise<unknown[]> }).showOpenFilePicker({
      types: [{ description: 'Markdown', accept: { 'text/markdown': ['.md'] } }],
      multiple: true,
    });
    const results = [];
    for (const handle of handles) {
      const file = await (handle as { getFile: () => Promise<File> }).getFile();
      const content = await file.text();
      results.push({ name: file.name, content });
    }
    return results;
  }

  // Fallback: use traditional input
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.md';
    input.multiple = true;
    input.onchange = async () => {
      const files = Array.from(input.files || []);
      const results = await Promise.all(
        files.map(async (f) => ({ name: f.name, content: await f.text() }))
      );
      resolve(results);
    };
    input.click();
  });
}

export function setupDragImport(
  element: HTMLElement,
  onImport: (files: Array<{ name: string; content: string }>) => void
): () => void {
  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = async (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const files = Array.from(e.dataTransfer?.files || []).filter(
      (f) => f.name.endsWith('.md')
    );
    const results = await Promise.all(
      files.map(async (f) => ({ name: f.name, content: await f.text() }))
    );
    onImport(results);
  };

  element.addEventListener('dragover', handleDragOver);
  element.addEventListener('drop', handleDrop);

  return () => {
    element.removeEventListener('dragover', handleDragOver);
    element.removeEventListener('drop', handleDrop);
  };
}