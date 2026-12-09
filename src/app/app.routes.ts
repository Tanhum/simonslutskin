import { Routes } from '@angular/router';
import { GalleryComponent } from './gallery.component';
import { LegalComponent } from './legal.component';
import { UploadComponent } from './upload.component';

export const routes: Routes = [
  {
    path: '',
    component: GalleryComponent,
    title: 'Галерея | симон слуцкин',
    data: { collection: 'main' },
  },
  {
    path: 'external-gallery',
    component: GalleryComponent,
    title: 'Другие художники | симон слуцкин',
    data: { collection: 'external' },
  },
  { path: 'upload', component: UploadComponent, title: 'Мастерская | симон слуцкин' },
  { path: 'legal', component: LegalComponent, title: 'Правовая информация | симон слуцкин' },
  { path: '**', redirectTo: '' },
];
