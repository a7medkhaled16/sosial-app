import { Component, inject } from '@angular/core';
import { CommonModule, formatDate } from '@angular/common';
import { NgxFileDropModule, NgxFileDropEntry, FileSystemFileEntry } from 'ngx-file-drop';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Posts } from '../../services/posts';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-model',
  standalone: true, 
  imports: [CommonModule, NgxFileDropModule,FormsModule],
  templateUrl: './post-model.html',
  styleUrls: ['./post-model.css'],   
})
export class PostModel {

   private ngbActiveModal = inject(NgbActiveModal)
   private postservice = inject(Posts)

   savedFile!:File
   title:string=''
  
  closemodel(){
  this.ngbActiveModal.dismiss('exist')
 }

 selectfile(e:any){
if (this.savedFile && e.target.files) {
    this.savedFile=e.target.files[0]
  }
 }

 createpost(){

  const formdata = new FormData()
  if(this.title){
  formdata.append('body',this.title)
  }
  if(this.savedFile){
  formdata.append('image',this.savedFile)
  }
 

  this.postservice.createpost(formdata).subscribe({
    next:(res)=>{
      console.log(res)
      if (res.message=='success') {
      this.ngbActiveModal.dismiss('success')
        
      }
    }
  })
 }

}
