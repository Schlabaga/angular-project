import { Component, OnInit } from '@angular/core';
import { EpisodeModel } from '../models/episode.model';
import { EpisodesService } from '../services/episodes';

@Component({
  selector: 'app-episode-list',
  standalone: false,
  templateUrl: './episode-list.html',
  styleUrl: './episode-list.scss',
})
export class EpisodeList implements OnInit {
  episodes!: EpisodeModel[];

  constructor(private episodesService: EpisodesService) {}

  ngOnInit(): void {
    this.episodes = this.episodesService.getAllEpisodes();
  }

  handleLike(episodeId: number): void {
    this.episodesService.likeEpisodeById(episodeId);
  }
}
