import { Component, Input } from '@angular/core';
import { POST } from '../../models/posts.interface';
import { DatePipe } from '@angular/common';
import { Comments } from "../../../comments/component/comments/comments";

@Component({
  selector: 'app-post',
  imports: [DatePipe, Comments],
  templateUrl: './post.html',
  styleUrl: './post.css',
})
export class Post {

@Input() post!:POST

onCommentAdded(newComment: any) {
    
    this.post.comments.unshift(newComment);
  }

}
