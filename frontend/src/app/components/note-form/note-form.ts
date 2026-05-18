import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NoteService } from '../../services/note';
import { Note } from '../../models/note';


@Component({
  selector: 'app-note-form',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './note-form.html',
  styleUrl: './note-form.css',
})
export class NoteForm {
  note: Note = {
    title: '',
    description: '',
    category: 'General',
    isPinned: false
  };
  submitting = false;
  error = '';

  constructor(private noteService: NoteService, private router: Router) { }

  onSubmit(): void {
    if (!this.note.title || !this.note.description) {
      this.error = 'Title and description are required';
      return;
    }
    this.submitting = true;
    this.noteService.createNote(this.note).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: () => {
        this.error = 'Failed to create note';
        this.submitting = false;
      }
    });
  }
}
