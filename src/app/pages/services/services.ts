import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [CommonModule, RouterModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {

  services = [
    {
      title: 'Mutual Fund Investment',
      desc: 'Professional guidance to invest in the right mutual funds.',
      points: [
        'Equity, Debt & Hybrid Funds',
        'Risk profiling',
        'Portfolio diversification',
        'Regular performance review'
      ]
    },
    {
      title: 'SIP Planning',
      desc: 'Systematic Investment Plans to build wealth over time.',
      points: [
        'Monthly disciplined investing',
        'Suitable for salaried individuals',
        'Power of compounding',
        'Flexible SIP amounts'
      ]
    },
    {
      title: 'Tax Saving (ELSS)',
      desc: 'Save tax under Section 80C with ELSS funds.',
      points: [
        'Tax saving up to ₹1.5 lakh',
        '3-year lock-in period',
        'Potential for higher returns',
        'Long-term wealth creation'
      ]
    },
    {
      title: 'Retirement Planning',
      desc: 'Secure your future with smart retirement planning.',
      points: [
        'Goal-based retirement corpus',
        'Inflation-adjusted planning',
        'Regular monitoring',
        'Peaceful post-retirement life'
      ]
    },
    {
      title: 'Child Education Planning',
      desc: 'Plan early for your child’s education expenses.',
      points: [
        'Higher education planning',
        'Systematic investments',
        'Long-term financial security',
        'Flexible investment options'
      ]
    }
  ];
  

}
