import { Injectable } from '@angular/core';
import { Note } from '../pages/models/note.model';

@Injectable({ providedIn: 'root' })
export class NotesService {
  private notes: Note[] = [];
  private nextId = 1;

  getNotes(): Note[] {
    return this.notes;
  }

  getNoteById(id: number): Note | undefined {
    return this.notes.find(n => n.id === id);
  }

  createNote(title: string, content: string) {
    this.notes.push({
      id: this.nextId++,
      title,
      content,
      createdAt: new Date(),
    });
  }

  updateNote(id: number, title: string, content: string) {
    const note = this.getNoteById(id);
    if (!note) return;
    note.title = title;
    note.content = content;
  }

  deleteNote(id: number) {
    this.notes = this.notes.filter(n => n.id !== id);
  }
}
