import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MoviesService, Movie } from '../../services/movies';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  movies: Movie[] = [];
  loading = true;
  currentPage = 1;
  searchQuery = '';

  filters = {
    genre: '',
    year: '',
    sort: 'popularity.desc',
  };

  constructor(public moviesService: MoviesService) {}

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies(append = false) {
    this.loading = !append;
    this.moviesService.getPopularMovies(this.currentPage).subscribe({
      next: (data) => {
        if (append) {
          this.movies = [...this.movies, ...data.results];
        } else {
          this.movies = data.results;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar películas:', error);
        this.loading = false;
      },
    });
  }

  searchMovies() {
    if (this.searchQuery.trim() === '') {
      this.currentPage = 1;
      this.loadMovies();
      return;
    }

    this.loading = true;
    this.moviesService.searchMovies(this.searchQuery).subscribe({
      next: (data) => {
        this.movies = data.results;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al buscar películas:', error);
        this.loading = false;
      },
    });
  }

  loadMoviesWithFilters() {
    this.currentPage = 1;
    this.loading = true;
    this.moviesService
      .discoverMovies(this.filters, this.currentPage)
      .subscribe({
        next: (data) => {
          this.movies = data.results;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error al filtrar películas:', error);
          this.loading = false;
        },
      });
  }

  loadMore() {
    this.currentPage++;
    this.loadMovies(true);
  }

  getReleaseYear(date: string): string {
    return date ? date.split('-')[0] : 'Desconocido';
  }
}
