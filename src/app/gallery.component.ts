import { Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Artwork, ArtworkCollection } from './artwork';
import { ArtworkService } from './artwork.service';

@Component({
  selector: 'app-gallery',
  imports: [RouterLink],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly artworkService = inject(ArtworkService);
  private previousBodyOverflow = '';
  private previouslyFocusedElement: HTMLElement | null = null;

  @ViewChild('previewCloseButton')
  set previewCloseButton(element: ElementRef<HTMLButtonElement> | undefined) {
    if (element && this.selectedArtwork()) element.nativeElement.focus();
  }

  readonly collection: ArtworkCollection =
    this.route.snapshot.data['collection'] === 'external' ? 'external' : 'main';
  readonly artworks = signal<Artwork[]>([]);
  readonly selectedArtwork = signal<Artwork | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');

  formatWorkCount(count: number): string {
    const remainder100 = count % 100;
    const remainder10 = count % 10;
    const noun =
      remainder100 >= 11 && remainder100 <= 14
        ? 'работ'
        : remainder10 === 1
          ? 'работа'
          : remainder10 >= 2 && remainder10 <= 4
            ? 'работы'
            : 'работ';
    return `${count} ${noun}`;
  }

  ngOnInit(): void {
    this.artworkService.getArtworks(this.collection).subscribe({
      next: (artworks) => {
        this.artworks.set(artworks);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Не удалось загрузить галерею. Попробуйте ещё раз чуть позже.');
        this.loading.set(false);
      },
    });
  }

  ngOnDestroy(): void {
    if (this.selectedArtwork()) {
      this.restorePageState();
      if (this.previouslyFocusedElement?.isConnected) this.previouslyFocusedElement.focus();
    }
  }

  openArtwork(artwork: Artwork): void {
    this.previouslyFocusedElement =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    this.selectedArtwork.set(artwork);
  }

  closeArtwork(): void {
    if (!this.selectedArtwork()) return;
    this.selectedArtwork.set(null);
    this.restorePageState();
    if (this.previouslyFocusedElement?.isConnected) this.previouslyFocusedElement.focus();
    this.previouslyFocusedElement = null;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeArtwork();
  }

  private restorePageState(): void {
    document.body.style.overflow = this.previousBodyOverflow;
  }
}
