import { Component } from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {Header} from '../header/header';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'app-main-view',
  imports: [
    MatSlideToggleModule,
    Header,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './main-view.html',
  styleUrl: './main-view.css',
})
export class MainView {

}
