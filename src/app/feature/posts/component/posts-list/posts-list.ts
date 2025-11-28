import { Component, inject } from '@angular/core';
import { Post } from "../post/post";
import { Posts } from '../../services/posts';
import { POST } from '../../models/posts.interface';

@Component({
  selector: 'app-posts-list',
  imports: [Post],
  templateUrl: './posts-list.html',
  styleUrl: './posts-list.css',
})
export class PostsList {
  posts:POST[]=[]
private postservice=inject(Posts)

ngOnInit():void{
  this.getall()
}
getall(){
this.postservice.getallposts().subscribe({
  next:(res)=>{console.log(res);
    this.posts=res.posts
  }
})
}
}