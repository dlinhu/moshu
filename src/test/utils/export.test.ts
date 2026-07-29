import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { exportMarkdown, exportHTML, exportPDF } from '../../utils/export';

// Mock URL API for jsdom
const mockCreateObjectURL = vi.fn().mockReturnValue('blob:test');
const mockRevokeObjectURL = vi.fn();

vi.stubGlobal('URL', {
  createObjectURL: mockCreateObjectURL,
  revokeObjectURL: mockRevokeObjectURL,
});

describe('exportMarkdown', () => {
  let clickSpy: ReturnType<typeof vi.fn>;
  let originalCreateElement: typeof document.createElement;

  beforeEach(() => {
    mockCreateObjectURL.mockClear();
    mockRevokeObjectURL.mockClear();

    clickSpy = vi.fn();
    originalCreateElement = document.createElement.bind(document);

    vi.spyOn(document, 'createElement').mockImplementation((tag: string) => {
      const element = originalCreateElement(tag);
      if (tag === 'a') {
        element.click = clickSpy;
      }
      return element;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should trigger download with correct blob', () => {
    exportMarkdown('# Hello', 'test');

    expect(mockCreateObjectURL).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
  });

  it('should append .md extension if not present', () => {
    let capturedDownload = '';
    vi.spyOn(document, 'createElement').mockImplementation((tag: string) => {
      const element = originalCreateElement(tag);
      if (tag === 'a') {
        element.click = clickSpy;
        Object.defineProperty(element, 'download', {
          set: (v) => { capturedDownload = v; },
          get: () => capturedDownload,
        });
      }
      return element;
    });

    exportMarkdown('# Hello', 'myfile');
    expect(capturedDownload).toBe('myfile.md');
  });

  it('should not append .md extension if already present', () => {
    let capturedDownload = '';
    vi.spyOn(document, 'createElement').mockImplementation((tag: string) => {
      const element = originalCreateElement(tag);
      if (tag === 'a') {
        element.click = clickSpy;
        Object.defineProperty(element, 'download', {
          set: (v) => { capturedDownload = v; },
          get: () => capturedDownload,
        });
      }
      return element;
    });

    exportMarkdown('# Hello', 'myfile.md');
    expect(capturedDownload).toBe('myfile.md');
  });
});

describe('exportHTML', () => {
  let clickSpy: ReturnType<typeof vi.fn>;
  let originalCreateElement: typeof document.createElement;

  beforeEach(() => {
    mockCreateObjectURL.mockClear();
    mockRevokeObjectURL.mockClear();

    clickSpy = vi.fn();
    originalCreateElement = document.createElement.bind(document);

    vi.spyOn(document, 'createElement').mockImplementation((tag: string) => {
      const element = originalCreateElement(tag);
      if (tag === 'a') {
        element.click = clickSpy;
      }
      return element;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should trigger download with HTML blob', () => {
    exportHTML('<p>Hello</p>', 'test');

    expect(mockCreateObjectURL).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
  });

  it('should generate complete HTML document', () => {
    let capturedBlob: Blob | null = null;
    mockCreateObjectURL.mockImplementation((blob: Blob) => {
      capturedBlob = blob;
      return 'blob:test';
    });

    exportHTML('<p>Test content</p>', 'article');

    expect(capturedBlob).not.toBeNull();
    expect(capturedBlob?.type).toBe('text/html;charset=utf-8');
  });

  it('should append .html extension if not present', () => {
    let capturedDownload = '';
    vi.spyOn(document, 'createElement').mockImplementation((tag: string) => {
      const element = originalCreateElement(tag);
      if (tag === 'a') {
        element.click = clickSpy;
        Object.defineProperty(element, 'download', {
          set: (v) => { capturedDownload = v; },
          get: () => capturedDownload,
        });
      }
      return element;
    });

    exportHTML('<p>Hello</p>', 'myfile');
    expect(capturedDownload).toBe('myfile.html');
  });

  it('should not append .html extension if already present', () => {
    let capturedDownload = '';
    vi.spyOn(document, 'createElement').mockImplementation((tag: string) => {
      const element = originalCreateElement(tag);
      if (tag === 'a') {
        element.click = clickSpy;
        Object.defineProperty(element, 'download', {
          set: (v) => { capturedDownload = v; },
          get: () => capturedDownload,
        });
      }
      return element;
    });

    exportHTML('<p>Hello</p>', 'myfile.html');
    expect(capturedDownload).toBe('myfile.html');
  });
});

describe('exportPDF', () => {
  it('should call window.print', () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});

    exportPDF();

    expect(printSpy).toHaveBeenCalledTimes(1);

    printSpy.mockRestore();
  });
});