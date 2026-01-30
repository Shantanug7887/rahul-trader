// ...existing code...
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
// @Component({
//   selector: 'app-root',
//   templateUrl: './app.component.html',
// })
export class Home {
  services = [
    {
      title: 'Mutual Fund Investment',
      desc: 'Invest in top-performing mutual funds based on your goals.'
    },
    {
      title: 'SIP Planning',
      desc: 'Build wealth with disciplined monthly investments.'
    },
    {
      title: 'Tax Saving (ELSS)',
      desc: 'Save tax while growing your wealth smartly.'
    },
    {
      title: 'Retirement Planning',
      desc: 'Plan today for a secure and comfortable retirement.'
    }
  ];
}

 

  