import { Component, inject } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-navbar',
  imports: [FormsModule, RouterLink, MatIconModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  protected searchQuery = '';
  private router = inject(Router);

  handleSubmit() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/results'], {
        queryParams: { q: this.searchQuery }
      });
      this.searchQuery = ''
    }
  }
}