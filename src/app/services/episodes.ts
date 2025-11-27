// src/app/services/episodes.service.ts

import { Injectable } from '@angular/core';

// Interface pour bien typer tes données (recommandé !)
export interface Episode {
  id: number;
  title: string;
  description: string;
  likes: number;
  isLiked: boolean; // Pour l'état dans l'application
}

@Injectable({
  // 'root' rend le service disponible dans toute l'application
  providedIn: 'root'
})
export class EpisodesService {

  // Les données mockées pour l'exemple (remplace par un appel API si tu en as une)
  private episodes: Episode[] = [
    { id: 1, title: 'La Vague de Sormiou', description: 'Session mythique...', likes: 12, isLiked: false },
    { id: 2, title: 'Le spot des Catalans', description: 'Un vent de folie !', likes: 25, isLiked: true },
    { id: 3, title: 'Les Calanques d\'En-Vau', description: 'Un secret bien gardé.', likes: 8, isLiked: false }
  ];

  constructor() { }

  /**
   * a. getAllEpisodes : Récupère tous les épisodes.
   * On retourne une copie pour éviter la modification directe du tableau.
   */
  public getAllEpisodes(): Episode[] {
    return [...this.episodes];
  }

  /**
   * b. getEpisodeById : Récupère un épisode par son ID.
   */
  public getEpisodeById(id: number): Episode | undefined {
    return this.episodes.find(e => e.id === id);
  }

  /**
   * c. likeEpisodeById : Ajoute/retire un "Like" à un épisode.
   */
  public likeEpisodeById(id: number): void {
    const episode = this.getEpisodeById(id);

    if (episode) {
      if (episode.isLiked) {
        episode.likes--;
      } else {
        episode.likes++;
      }
      episode.isLiked = !episode.isLiked;
      console.log(`Episode ${id} mis à jour. Likes: ${episode.likes}`);
    }
  }
}
