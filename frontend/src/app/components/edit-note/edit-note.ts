import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NoteService } from '../../services/note';
import { Note } from '../../models/note';

@Component({
  selector: 'app-edit-note',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './edit-note.html',
  styleUrl: './edit-note.css',
})
export class EditNote implements OnInit {
  note: Note = {
    title: '',
    description: '',
    category: 'General',
    isPinned: false
  };
  noteId = '';
  loading = true;
  submitting = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private noteService: NoteService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.noteId = this.route.snapshot.paramMap.get('id') || '';

    console.log('Note ID:', this.noteId);

    this.noteService.getNoteById(this.noteId).subscribe({
      next: (data) => {
        console.log('Data received:', data);
        this.note = { ...data };
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log('Error loading note:', err);
        this.error = 'Failed to load note';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit(): void {
    if (!this.note.title || !this.note.description) {
      this.error = 'Title and description are required';
      return;
    }
    this.submitting = true;
    this.noteService.updateNote(this.noteId, this.note).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: () => {
        this.error = 'Failed to update note';
        this.submitting = false;
        this.cdr.detectChanges();
      }
    });
  }
}