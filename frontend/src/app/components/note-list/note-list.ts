import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NoteService } from '../../services/note';
import { Note } from '../../models/note';

@Component({
  selector: 'app-note-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './note-list.html',
  styleUrl: './note-list.css',
})
export class NoteList implements OnInit {
  notes: Note[] = [];
  loading = true;
  error = '';

  constructor(
    private noteService: NoteService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadNotes();
  }

  loadNotes(): void {
    this.loading = true;
    this.error = '';
    this.cdr.detectChanges();  // force update before load

    this.noteService.getAllNotes().subscribe({
      next: (data) => {
        this.notes = [...data];  // spread to create new array reference
        this.loading = false;
        this.cdr.detectChanges();  // force update after load
      },
      error: (err) => {
        this.error = 'Failed to load notes';
        this.loading = false;
        this.cdr.detectChanges();  // force update on error
      }
    });
  }

  deleteNote(id: string): void {
    if (confirm('Are you sure you want to delete this note?')) {
      this.noteService.deleteNote(id).subscribe({
        next: () => {
          this.notes = this.notes.filter(n => n._id !== id);
          this.cdr.detectChanges();  // force update after delete
        },
        error: () => {
          alert('Failed to delete note');
        }
      });
    }
  }
}