import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MoviesService } from '../../services/movies';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movie-detail.component.html',
  styleUrl: './movie-detail.component.scss',
})
export class MovieDetailComponent implements OnInit {
  movie: any = null;
  loading = true;

  // Formulario de reseña
  reviewForm = {
    name: '',
    rating: '',
    text: '',
  };

  reviews: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public moviesService: MoviesService
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const id = params['id'];
      if (id) {
        this.loadMovieDetails(id);
        this.loadReviews(id);
      }
    });
  }

  loadMovieDetails(id: number) {
    this.loading = true;
    this.moviesService.getMovieDetails(id).subscribe({
      next: (data) => {
        this.movie = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar detalles:', error);
        this.loading = false;
        this.router.navigate(['/']);
      },
    });
  }

  getDirector(): string {
    if (!this.movie?.credits?.crew) return 'Desconocido';
    const director = this.movie.credits.crew.find(
      (person: any) => person.job === 'Director'
    );
    return director ? director.name : 'Desconocido';
  }

  getMainCast(): any[] {
    return this.movie?.credits?.cast?.slice(0, 8) || [];
  }

  getGalleryImages(): any[] {
    return this.movie?.images?.backdrops?.slice(0, 6) || [];
  }

  formatDate(date: string): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('es-ES');
  }

  formatMoney(amount: number): string {
    if (!amount) return 'N/A';
    return `${(amount / 1000000).toFixed(1)}M`;
  }

  submitReview() {
    if (
      !this.reviewForm.name ||
      !this.reviewForm.rating ||
      !this.reviewForm.text
    ) {
      alert('Por favor completa todos los campos');
      return;
    }

    const review = {
      name: this.reviewForm.name,
      rating: parseInt(this.reviewForm.rating),
      text: this.reviewForm.text,
      date: new Date().toISOString(),
    };

    this.saveReview(this.movie.id, review);
    this.loadReviews(this.movie.id);

    // Limpiar formulario
    this.reviewForm = { name: '', rating: '', text: '' };
    alert('¡Reseña publicada exitosamente!');
  }

  saveReview(movieId: number, review: any) {
    const reviews = JSON.parse(localStorage.getItem('movieReviews') || '{}');
    if (!reviews[movieId]) reviews[movieId] = [];
    reviews[movieId].push(review);
    localStorage.setItem('movieReviews', JSON.stringify(reviews));
  }

  loadReviews(movieId: number) {
    const reviews = JSON.parse(localStorage.getItem('movieReviews') || '{}');
    this.reviews = reviews[movieId] || [];
  }

  getStars(rating: number): string {
    return '⭐'.repeat(rating);
  }
}
