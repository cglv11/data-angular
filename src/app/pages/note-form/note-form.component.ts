import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotesService } from '../../services/notes.service';

@Component({
  standalone: true,
  selector: 'app-note-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './note-form.component.html',
})
export class NoteFormComponent implements OnInit {
  title = '';
  content = '';
  isEdit = false;
  noteId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private notesService: NotesService,
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.noteId = +id;
      const note = this.notesService.getNoteById(this.noteId);
      if (note) {
        this.title = note.title;
        this.content = note.content;
      }
    }
  }

  save() {
    if (this.isEdit && this.noteId) {
      this.notesService.updateNote(this.noteId, this.title, this.content);
    } else {
      this.notesService.createNote(this.title, this.content);
    }
    this.router.navigate(['/notes']);
  }

  goBack(): void {
    this.router.navigate(['/notes']);
  }
}
