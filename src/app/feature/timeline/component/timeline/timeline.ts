import { Component, inject } from '@angular/core';
import { PostsList } from "../../../posts/component/posts-list/posts-list";
import {  NgbModal, NgbModalModule} from '@ng-bootstrap/ng-bootstrap';
import { PostModel } from '../../../posts/component/post-model/post-model';
import { POST } from '../../../posts/models/posts.interface';
import { Posts } from '../../../posts/services/posts';

@Component({
  selector: 'app-timeline',
  imports: [PostsList, NgbModalModule],
  templateUrl: './timeline.html',
  styleUrl: './timeline.css',
})
export class Timeline {


  posts:POST[]=[]
  private postservice=inject(Posts)

 private NgbModal = inject(NgbModal);

 getall(){
this.postservice.getallposts().subscribe({
  next:(res)=>{console.log(res);
    this.posts=res.posts
  }
})
}


 postmodel(){
  this.NgbModal.open(PostModel).result.then((result)=>{
console.log('result', result);

  },(reason)=>{
    console.log('reason',reason);  
    if (reason=='success') {
      this.getall()
    }
  })
 }
 
}
