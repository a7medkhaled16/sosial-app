import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Commentservice } from '../../services/commentservice';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-comments',
  imports: [FormsModule],
  templateUrl: './comments.html',
  styleUrl: './comments.css',
})
export class Comments {
private commentservice= inject(Commentservice)
commenttxt:string=''
@Input() postid!:string
 @Output() commentAdded = new EventEmitter<any>();
addcomment(){
console.log(this.commenttxt,this.postid);

  this.commentservice.createcomment(this.commenttxt,this.postid).subscribe({
    next:(res)=>{
      console.log(res);
      const newComment = res.comments[res.comments.length - 1];
        this.commentAdded.emit(newComment);
      this.commenttxt=''
    },
    error: err => console.log(err)
  })
}
}
