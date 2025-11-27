import { LOCALE_ID, NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

// import pour la localisation en fr
import {registerLocaleData} from "@angular/common";
import * as fr from '@angular/common/locales/fr'

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Episode } from './episode/episode';
import { Header } from './header/header';
import {UserNotePipe} from './shared/user-note.pipe';
import { EpisodeList } from './episode-list/episode-list';
import { LandingPage } from './landing-page/landing-page';

@NgModule({
  declarations: [
    App,
    Episode,
    Header,
    UserNotePipe,
    EpisodeList,
    LandingPage
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    {provide: LOCALE_ID, useValue: 'fr-FR'}
  ],
  bootstrap: [App]
})
export class AppModule {
  constructor() {
    registerLocaleData(fr.default);
  }
}
