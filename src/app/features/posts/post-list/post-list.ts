import { Component, inject, Input, OnDestroy, OnInit } from "@angular/core";
import { MatExpansionModule } from "@angular/material/expansion";
import { Post } from "../models/posts/posts";
import { PostsService } from "../services/posts.service";
import { Subject, takeUntil } from "rxjs";
import { MatAnchor } from "@angular/material/button";

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.html',
  styleUrls: ['./post-list.scss'],
  imports: [
    MatExpansionModule,
    MatAnchor
]
})
export class PostList implements OnInit, OnDestroy {
  posts: Post[] = [];
  destroy$ = new Subject<void>();

  postsService: PostsService = inject(PostsService);

  ngOnInit(): void {
    this.posts = this.postsService.getPosts();
    this.postsService.getPostsUpdateListener().pipe(
      takeUntil(this.destroy$)
    ).subscribe((posts: Post[]) => {
      this.posts = posts;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
