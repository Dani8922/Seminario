import { Component, OnInit } from '@angular/core';
import { IonicModule} from '@ionic/angular'
import { CommonModule } from '@angular/common';
import { PostsService } from 'src/app/services/posts.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [IonicModule, CommonModule, RouterLink],
})
export class HomeComponent  implements OnInit {
  posts: any[] = [];
  loading = true;

  constructor(private postsService: PostsService) { }

  ngOnInit() {
    this.postsService.getPosts().subscribe({
      next: (data) => {
        this.posts = data.slice(0, 10);
        this.loading = false;
      },
      error: (er) => {
        console.error('Error al consumir una API', er)
      }
    })
  }

}

