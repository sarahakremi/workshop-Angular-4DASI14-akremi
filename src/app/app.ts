import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './compoments/navbar/navbar';
import { Header } from './compoments/header/header';
import { Footer } from './compoments/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Navbar,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myproject');
}
