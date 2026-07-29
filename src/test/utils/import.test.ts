import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { importMarkdownFiles, setupDragImport } from '../../utils/import';

describe('importMarkdownFiles', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('should use File System Access API when available', async () => {
    const mockFileHandle = {
      getFile: vi.fn().mockResolvedValue({
        name: 'test.md',
        text: () => Promise.resolve('# Test content'),
      }),
    };

    vi.stubGlobal('showOpenFilePicker', vi.fn().mockResolvedValue([mockFileHandle]));

    const result = await importMarkdownFiles();

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual({
      name: 'test.md',
      content: '# Test content',
    });
  });

  it('should pass correct options to showOpenFilePicker', async () => {
    const mockShowOpenFilePicker = vi.fn().mockResolvedValue([]);
    vi.stubGlobal('showOpenFilePicker', mockShowOpenFilePicker);

    await importMarkdownFiles();

    expect(mockShowOpenFilePicker).toHaveBeenCalledWith({
      types: [{ description: 'Markdown', accept: { 'text/markdown': ['.md'] } }],
      multiple: true,
    });
  });

  it('should handle multiple files from File System API', async () => {
    const mockFileHandle1 = {
      getFile: vi.fn().mockResolvedValue({
        name: 'file1.md',
        text: () => Promise.resolve('# File 1'),
      }),
    };
    const mockFileHandle2 = {
      getFile: vi.fn().mockResolvedValue({
        name: 'file2.md',
        text: () => Promise.resolve('# File 2'),
      }),
    };

    vi.stubGlobal('showOpenFilePicker', vi.fn().mockResolvedValue([mockFileHandle1, mockFileHandle2]));

    const result = await importMarkdownFiles();

    expect(result).toHaveLength(2);
    expect(result[0].name).toBe('file1.md');
    expect(result[1].name).toBe('file2.md');
  });
});

describe('setupDragImport', () => {
  let element: HTMLElement;
  let onImport: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    element = document.createElement('div');
    onImport = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should add dragover and drop event listeners', () => {
    const addEventListenerSpy = vi.spyOn(element, 'addEventListener');

    const cleanup = setupDragImport(element, onImport);

    expect(addEventListenerSpy).toHaveBeenCalledWith('dragover', expect.any(Function));
    expect(addEventListenerSpy).toHaveBeenCalledWith('drop', expect.any(Function));

    cleanup();
  });

  it('should remove event listeners on cleanup', () => {
    const removeEventListenerSpy = vi.spyOn(element, 'removeEventListener');

    const cleanup = setupDragImport(element, onImport);
    cleanup();

    expect(removeEventListenerSpy).toHaveBeenCalledWith('dragover', expect.any(Function));
    expect(removeEventListenerSpy).toHaveBeenCalledWith('drop', expect.any(Function));
  });

  it('should prevent default on dragover', () => {
    let capturedHandler: ((e: DragEvent) => void) | null = null;
    vi.spyOn(element, 'addEventListener').mockImplementation((event, handler) => {
      if (event === 'dragover') {
        capturedHandler = handler as (e: DragEvent) => void;
      }
    });

    setupDragImport(element, onImport);

    const mockEvent = {
      preventDefault: vi.fn(),
      stopPropagation: vi.fn(),
    } as unknown as DragEvent;

    if (capturedHandler) {
      capturedHandler(mockEvent);
    }

    expect(mockEvent.preventDefault).toHaveBeenCalled();
    expect(mockEvent.stopPropagation).toHaveBeenCalled();
  });

  it('should prevent default and stop propagation on drop', () => {
    let capturedHandler: ((e: DragEvent) => void) | null = null;
    vi.spyOn(element, 'addEventListener').mockImplementation((event, handler) => {
      if (event === 'drop') {
        capturedHandler = handler as (e: DragEvent) => void;
      }
    });

    setupDragImport(element, onImport);

    const mockEvent = {
      preventDefault: vi.fn(),
      stopPropagation: vi.fn(),
      dataTransfer: { files: [] },
    } as unknown as DragEvent;

    if (capturedHandler) {
      capturedHandler(mockEvent);
    }

    expect(mockEvent.preventDefault).toHaveBeenCalled();
    expect(mockEvent.stopPropagation).toHaveBeenCalled();
  });

  it('should return a cleanup function', () => {
    const cleanup = setupDragImport(element, onImport);
    expect(typeof cleanup).toBe('function');
    cleanup();
  });
});