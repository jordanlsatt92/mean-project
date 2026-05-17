import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PostCreate } from './features/posts/post-create/post-create';
import { Header } from './layout/header/header';
import { PostList } from './features/posts/post-list/post-list';
import { Post } from './features/posts/models/posts/posts';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    PostCreate,
    Header,
    PostList
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  
}
