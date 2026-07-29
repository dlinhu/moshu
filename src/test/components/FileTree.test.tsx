import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FileTree } from '../../components/sidebar/FileTree';
import { FileTreeNode } from '../../components/sidebar/FileTreeNode';
import { useDocStore } from '../../store/docStore';

// Mock the docStore
const mockOpenTab = vi.fn();
const mockGetState = vi.fn(() => ({
  openTab: mockOpenTab,
  documents: [],
  folders: [],
  tabs: [],
  activeTabId: null,
}));

vi.mock('../../store/docStore', () => ({
  useDocStore: vi.fn(),
}));

(useDocStore as any).getState = mockGetState;

describe('FileTree', () => {
  const mockDocuments = [
    {
      id: 'doc-1',
      title: 'Document 1',
      content: '# Content 1',
      folderId: null,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 0,
    },
    {
      id: 'doc-2',
      title: 'Document 2',
      content: '# Content 2',
      folderId: 'folder-1',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 1,
    },
  ];

  const mockFolders = [
    {
      id: 'folder-1',
      name: 'Folder 1',
      parentId: null,
      sortOrder: 0,
    },
    {
      id: 'folder-2',
      name: 'Folder 2',
      parentId: 'folder-1',
      sortOrder: 1,
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    (useDocStore as any).mockImplementation((selector: any) => {
      const state = {
        documents: mockDocuments,
        folders: mockFolders,
        openTab: mockOpenTab,
      };
      return selector(state);
    });
  });

  it('should render root documents', () => {
    const mockOnContextMenu = vi.fn();
    render(<FileTree onContextMenu={mockOnContextMenu} />);

    expect(screen.getByText('📄 Document 1')).toBeTruthy();
  });

  it('should render root folders', () => {
    const mockOnContextMenu = vi.fn();
    render(<FileTree onContextMenu={mockOnContextMenu} />);

    expect(screen.getByText('📁 Folder 1')).toBeTruthy();
  });

  it('should call openTab when document is clicked', () => {
    const mockOnContextMenu = vi.fn();
    render(<FileTree onContextMenu={mockOnContextMenu} />);

    const doc1 = screen.getByText('📄 Document 1');
    fireEvent.click(doc1);

    expect(mockOpenTab).toHaveBeenCalledWith('doc-1');
  });

  it('should call onContextMenu when right-clicking a document', () => {
    const mockOnContextMenu = vi.fn();
    render(<FileTree onContextMenu={mockOnContextMenu} />);

    const doc1 = screen.getByText('📄 Document 1');
    fireEvent.contextMenu(doc1);

    expect(mockOnContextMenu).toHaveBeenCalled();
  });

  it('should call onContextMenu when right-clicking a folder', () => {
    const mockOnContextMenu = vi.fn();
    render(<FileTree onContextMenu={mockOnContextMenu} />);

    const folder1 = screen.getByText('📁 Folder 1');
    fireEvent.contextMenu(folder1);

    expect(mockOnContextMenu).toHaveBeenCalled();
  });

  it('should show "未命名" for documents without title', () => {
    const documentsWithoutTitle = [
      {
        id: 'doc-3',
        title: '',
        content: '',
        folderId: null,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        isDraft: false,
        sortOrder: 0,
      },
    ];

    (useDocStore as any).mockImplementation((selector: any) => {
      const state = {
        documents: documentsWithoutTitle,
        folders: [],
        openTab: mockOpenTab,
      };
      return selector(state);
    });

    const mockOnContextMenu = vi.fn();
    render(<FileTree onContextMenu={mockOnContextMenu} />);

    expect(screen.getByText('📄 未命名')).toBeTruthy();
  });
});

describe('FileTreeNode', () => {
  const mockDocuments = [
    {
      id: 'doc-2',
      title: 'Document 2',
      content: '# Content 2',
      folderId: 'folder-1',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDraft: false,
      sortOrder: 1,
    },
  ];

  const mockFolder = {
    id: 'folder-1',
    name: 'Folder 1',
    parentId: null,
    sortOrder: 0,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useDocStore as any).mockImplementation((selector: any) => {
      const state = {
        openTab: mockOpenTab,
      };
      return selector(state);
    });
  });

  it('should render folder with documents', () => {
    const mockOnContextMenu = vi.fn();
    render(
      <FileTreeNode
        node={mockFolder}
        documents={mockDocuments}
        childFolders={[]}
        depth={0}
        onContextMenu={mockOnContextMenu}
      />
    );

    expect(screen.getByText('📁 Folder 1')).toBeTruthy();
    expect(screen.getByText('📄 Document 2')).toBeTruthy();
  });

  it('should toggle folder expansion when clicked', () => {
    const mockOnContextMenu = vi.fn();
    render(
      <FileTreeNode
        node={mockFolder}
        documents={mockDocuments}
        childFolders={[]}
        depth={0}
        onContextMenu={mockOnContextMenu}
      />
    );

    const folder = screen.getByText('📁 Folder 1');
    // Initially expanded, so document should be visible
    expect(screen.getByText('📄 Document 2')).toBeTruthy();

    // Click to collapse
    fireEvent.click(folder);
    // After collapse, document should not be visible
    expect(screen.queryByText('📄 Document 2')).toBeNull();
  });

  it('should call openTab when document inside folder is clicked', () => {
    const mockOnContextMenu = vi.fn();
    render(
      <FileTreeNode
        node={mockFolder}
        documents={mockDocuments}
        childFolders={[]}
        depth={0}
        onContextMenu={mockOnContextMenu}
      />
    );

    const doc = screen.getByText('📄 Document 2');
    fireEvent.click(doc);

    expect(mockOpenTab).toHaveBeenCalledWith('doc-2');
  });
});