import {Component, OnInit, Input} from '@angular/core';
import {EpisodeModel} from "../models/episode.model"

@Component({
  selector: 'app-episode',
  standalone: false,
  templateUrl: './episode.html',
  styleUrl: './episode.scss',
})
export class Episode implements OnInit {

  @Input() episode!: EpisodeModel;
  buttonLabel!: string;

  ngOnInit(): void {
    this.buttonLabel = 'Like';
  }

  onLike() {
    if (this.buttonLabel == 'Like') {
      this.episode.like++
      this.buttonLabel = 'Unlike';
    } else {
      this.episode.like--
      this.buttonLabel = 'Like';
    }
  }
}
