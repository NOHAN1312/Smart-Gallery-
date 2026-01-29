
export type MediaType = 'image' | 'video';

export interface MediaItem {
  id: string;
  name: string;
  type: MediaType;
  url: string;
  size: number;
  date: number;
  folderId: string | null;
  isLocked: boolean;
  isTrashed: boolean;
}

export interface Folder {
  id: string;
  name: string;
  isLocked: boolean;
  path: string;
  createdAt: number;
}

export type ViewMode = 'grid' | 'list';
export type SortOption = 'name' | 'date' | 'size';

export interface AppState {
  media: MediaItem[];
  folders: Folder[];
  currentFolderId: string | null;
  viewMode: ViewMode;
  sortBy: SortOption;
  searchQuery: string;
  isScanning: boolean;
  activeTab: 'images' | 'videos' | 'trash';
}
