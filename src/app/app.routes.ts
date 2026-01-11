import { Routes } from '@angular/router';
import { NoteFormComponent } from './pages/note-form/note-form.component';
import { NotesListComponent } from './pages/note-list/note-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'notes', pathMatch: 'full' },
  { path: 'notes', component: NotesListComponent },
  { path: 'notes/new', component: NoteFormComponent },
  { path: 'notes/edit/:id', component: NoteFormComponent },
];
