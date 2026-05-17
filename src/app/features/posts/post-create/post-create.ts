import { Component, inject } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { Post } from "../models/posts/posts";
import { PostsService } from "../services/posts.service";

@Component({
    selector: 'app-post-create',
    templateUrl: './post-create.html',
    styleUrl: './post-create.scss',
    standalone: true,
    imports: [
        FormsModule,
        MatInputModule,
        MatCardModule,
        MatButtonModule
    ]
})
export class PostCreate {
    enteredTitle: string = '';
    enteredContent: string = '';

    postsService = inject(PostsService);

    onSavePost(form: NgForm) {
        const post: Post = {
            title: form.value.title,
            content: form.value.content
        }
        this.postsService.addPost(post);
        form.resetForm();
    }
}