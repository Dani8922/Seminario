import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { PhotosService, Photo } from '../../services/photos.service';


@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class GalleryComponent implements OnInit {
  photos: Photo[] = [];
  loading = true;
  errorMsg = '';
  constructor(private photoService: PhotosService) { }

  ngOnInit():void {
    this.photoService.getPhotos().subscribe({
      next: (data) => {
        this.photos = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('No se pudieron cargar las imagenes', err);
        this.loading = false;
      }
    })
  }

  trackById(_: number, item: Photo){
    return item.id;
  }

}