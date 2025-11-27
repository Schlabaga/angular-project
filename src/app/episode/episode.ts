import { Component, Input, Output, EventEmitter } from '@angular/core';
import { EpisodeModel } from '../models/episode.model';

@Component({
  selector: 'app-episode',
  standalone: false,
  templateUrl: './episode.html',
  styleUrl: './episode.scss',
})
export class Episode {
  @Input() episode!: EpisodeModel;
  @Output() episodeLiked = new EventEmitter<number>();

  onLike(): void {
    // On notifie le parent avec l'ID de l'épisode
    this.episodeLiked.emit(this.episode.id);
  }
}
