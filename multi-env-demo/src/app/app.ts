import { Component } from '@angular/core';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Multi Environment Demo';
  envName = environment.envName;
  production = environment.production;
  apiUrl = environment.apiUrl;
}