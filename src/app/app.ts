import {Component, OnInit, signal} from '@angular/core';
import {EpisodeModel} from './models/episode.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('starwars');

  myEpisode4!: EpisodeModel;
  myEpisode5!: EpisodeModel;
  myEpisode6!: EpisodeModel;
  episodes!: EpisodeModel[];

  ngOnInit() {
    this.myEpisode4 = new EpisodeModel(
      'La guerre des étoiles',
      '1977',
      121,
      8.6,
      'Luke Skywalker se joint à un chevalier Jedi, un pilote arrogant, un Wookiee et à deux droïdes pour sauver la galaxie de l\'Empire, tout en essayant de sauver la princesse Léia du maléfique Dark Vador.',
      'Georges Lucas',
      'Mark Hamill',
      'Harrison Ford',
      'Carrie Fischer',
      'images/episode4.png',
      73,
      4.3
    );
    this.myEpisode5 = new EpisodeModel(
      'L\'empire contre attaque',
      '1980',
      124,
      8.7,
      'Après que les rebelles soient brutalement maîtrisés par l\'Empire sur la planète de glace Hoth, Luke Skywalker commence son entraînement de Jedi avec Yoda, tandis que ses amis sont poursuivis par Dark Vador.',
      'Irvin Kershner',
      'Mark Hamill',
      'Harrison Ford',
      'Carrie Fischer',
      'images/episode5.png',
      77,
      4.8
    );
    this.myEpisode6 = new EpisodeModel(
      'Le retour du Jedi',
      '1983',
      131,
      8.3,
      'Après une mission risquée qui a permis de sauver Han Solo des mains de Jabba le Hutt, les rebelles se rendent à Endor pour détruire une nouvelle Etoile de la mort, encore plus puissante. Pendant ce temps, Luke se bat pour aider Dark Vador à sortir du côté obscur sans tomber dans le piège de l\'Empereur.',
      'Richard Marquand',
      'Mark Hamill',
      'Harrison Ford',
      'Carrie Fischer',
      'images/episode6.png',
      71,
      3.9
    );
    this.episodes = [this.myEpisode4, this.myEpisode5, this.myEpisode6];
  }
}
