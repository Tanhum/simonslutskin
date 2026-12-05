import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ArtworkService } from './artwork.service';
import { SUPABASE_FUNCTIONS_URL } from './supabase.config';

describe('ArtworkService', () => {
  let service: ArtworkService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ArtworkService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('requests all collections for the artist management list', () => {
    service.getArtworks('all').subscribe((artworks) => {
      expect(artworks).toHaveLength(1);
      expect(artworks[0].collection).toBe('external');
    });

    const request = httpTesting.expectOne(
      (req) => req.url === `${SUPABASE_FUNCTIONS_URL}/artworks`,
    );
    expect(request.request.params.get('collection')).toBe('all');
    request.flush([
      {
        id: 'external-artwork',
        collection: 'external',
        title: '1',
        description: '',
        size: '20 × 30 см',
        style: 'Масло',
        artist: 'Другой художник',
        imageUrl: 'https://example.com/artwork.jpg',
        createdAt: '2026-12-05T00:00:00Z',
      },
    ]);
  });
});
