import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-vitrine',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './vitrine.html'
})
export class VitrineComponent {
  produtos = [
    { id: 1, nome: 'Tênis Nike', preco: 299, imagem: 'https://imgnike-a.akamaihd.net/768x768/0286567TA8.jpg' },
    { id: 2, nome: 'Camiseta Palmeiras', preco: 99, imagem: 'https://imgcentauro-a.akamaihd.net/660x660/9974NA42A2.jpg' },
    { id: 3, nome: 'Boné Puma', preco: 79, imagem: 'https://images.puma.com/image/upload/f_auto,q_auto,w_600,b_rgb:FAFAFA/global/026609/01/fnd/BRA/fmt/png' },
    { id: 4, nome: 'Boné Puma', preco: 279, imagem: 'https://images.tcdn.com.br/img/img_prod/1303097/jaqueta_nike_dri_fit_epic_knit_masculina_91439_variacao_342603_1_880b92393ceeef212f17279c9a0d60e3.jpg'}

  ];
}