import { Routes } from '@angular/router';
import { Authlayout } from './core/layouts/authlayout/authlayout';
import { Signin } from './core/auth/signin/signin';
import { Signup } from './core/auth/signup/signup';
import { Mainlayout } from './core/layouts/mainlayout/mainlayout';
// import { Comments } from './feature/comments/component/comments/comments';
import { Timeline } from './feature/timeline/component/timeline/timeline';

export const routes: Routes = [
    {path:'',component:Authlayout,children:[
        {path:'',redirectTo:'signin',pathMatch:'full'},
        {path:'signin',component:Signin},
        {path:'signup',component:Signup}
    ]},
    {path:'',component:Mainlayout,children:[
        {path:'home',component:Timeline},
    ]}
];
