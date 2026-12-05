export type ArtworkCollection = 'main' | 'external';

export interface Artwork {
  id: string;
  collection: ArtworkCollection;
  title: string;
  description: string;
  size: string;
  style: string;
  artist: string;
  imageUrl: string;
  createdAt: string;
}

export interface ArtworkDetails {
  collection?: ArtworkCollection;
  title: string;
  description: string;
  size: string;
  style: string;
  artist: string;
}
