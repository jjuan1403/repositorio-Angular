import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactosService } from './services/contactos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent implements OnInit {

  contactos: any[] = [];

  constructor(
    private contactosService: ContactosService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.contactosService.getContactos().subscribe({
      next: (data: any[]) => {
        this.contactos = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }
}