import { Routes } from '@angular/router';
import { EditNote } from './components/edit-note/edit-note';
import { NoteForm } from './components/note-form/note-form';
import { NoteList } from './components/note-list/note-list';
import { AuthGuard } from './guards/auth-guard';
import { Login } from './components/login/login';


export const routes: Routes = [
    { path: '', component: NoteList, canActivate: [AuthGuard] },
    { path: 'add', component: NoteForm, canActivate: [AuthGuard] },
    { path: 'edit/:id', component: EditNote, canActivate: [AuthGuard] },
    { path: 'login', component: Login },
    { path: '**', redirectTo: 'login' }
];
