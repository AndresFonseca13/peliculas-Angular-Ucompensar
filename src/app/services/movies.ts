import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Movie {
  id: number;
  title: string;
  poster_path: string;
  backdrop_path: string;
  overview: string;
  vote_average: number;
  release_date: string;
  runtime?: number;
  genres?: Array<{ id: number; name: string }>;
  credits?: any;
  images?: any;
}

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private readonly API_KEY = '88b2de2030df1b7ba2ccf085e8387aa2';
  private readonly BASE_URL = 'https://api.themoviedb.org/3';
  readonly IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

  constructor(private http: HttpClient) {}

  getPopularMovies(page: number = 1): Observable<any> {
    return this.http.get(
      `${this.BASE_URL}/movie/popular?api_key=${this.API_KEY}&language=es-ES&page=${page}`
    );
  }

  searchMovies(query: string, page: number = 1): Observable<any> {
    return this.http.get(
      `${this.BASE_URL}/search/movie?api_key=${
        this.API_KEY
      }&language=es-ES&query=${encodeURIComponent(query)}&page=${page}`
    );
  }

  discoverMovies(filters: any, page: number = 1): Observable<any> {
    let url = `${this.BASE_URL}/discover/movie?api_key=${this.API_KEY}&language=es-ES&page=${page}`;

    if (filters.genre) url += `&with_genres=${filters.genre}`;
    if (filters.year) url += `&primary_release_year=${filters.year}`;
    if (filters.sort) url += `&sort_by=${filters.sort}`;

    return this.http.get(url);
  }

  getMovieDetails(movieId: number): Observable<any> {
    return this.http.get(
      `${this.BASE_URL}/movie/${movieId}?api_key=${this.API_KEY}&language=es-ES&append_to_response=credits,images`
    );
  }

  getImageUrl(path: string, size: string = 'w500'): string {
    return path
      ? `${this.IMAGE_BASE_URL}/${size}${path}`
      : 'https://via.placeholder.com/500x750?text=Sin+Imagen';
  }
}
