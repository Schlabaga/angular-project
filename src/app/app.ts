import {Component, NgModule} from '@angular/core';
import { AppRoutingModule} from './app-routing-module';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})

@NgModule({


})
export class App {
  // Le parent App n'a plus besoin de gérer les données,
  // c'est EpisodeList qui s'en charge via le service.
}
