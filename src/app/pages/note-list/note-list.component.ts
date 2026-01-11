import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NotesService } from '../../services/notes.service';
import { Note } from '../models/note.model';

@Component({
  standalone: true,
  selector: 'app-notes-list',   
  imports: [CommonModule, RouterModule],
  templateUrl: './note-list.component.html',
})
export class NotesListComponent implements OnInit {
  notes: Note[] = [];

  constructor(
    private notesService: NotesService,
    private router: Router
  ) {}

  ngOnInit() {
    this.notes = this.notesService.getNotes();
  }

  delete(id: number) {
    this.notesService.deleteNote(id);
    this.notes = this.notesService.getNotes();
  }
}
