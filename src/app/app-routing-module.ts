import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {EpisodeList} from './episode-list/episode-list';
import {LandingPage} from './landing-page/landing-page';

const routes: Routes = [
  {path: 'episodes', component: EpisodeList},
  {path: '', component: LandingPage}
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class AppRoutingModule { }
