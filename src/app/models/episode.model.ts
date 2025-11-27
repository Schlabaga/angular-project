export class EpisodeModel {
  id: number;
  title: string;
  movieYear: string;
  duration: number;
  noteIMDb: number;
  synopsis: string;
  director: string;
  actor1: string;
  actor2: string;
  actor3: string;
  afficheUrl: string;
  like: number;
  userNote?: number;
  isLiked: boolean;

  constructor(id: number, title: string, movieYear: string, duration: number, noteIMDb: number, synopsis: string, director: string, actor1: string, actor2: string, actor3: string, afficheUrl: string, like: number, userNote?: number, isLiked: boolean = false) {
    this.id = id;
    this.title = title;
    this.movieYear = movieYear;
    this.duration = duration;
    this.noteIMDb = noteIMDb;
    this.synopsis = synopsis;
    this.director = director;
    this.actor1 = actor1;
    this.actor2 = actor2;
    this.actor3 = actor3;
    this.afficheUrl = afficheUrl;
    this.like = like;
    this.userNote = userNote;
    this.isLiked = isLiked;
  }
}
