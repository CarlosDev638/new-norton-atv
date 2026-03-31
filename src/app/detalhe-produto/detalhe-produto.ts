import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalhe-produto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalhe-produto.html'
})
export class DetalheProdutoComponent {

  produto: any;

  produtos = [
    { id: 1, nome: 'Tênis', preco: 200, descricao: 'Tênis confortável', imagem: 'https://imgnike-a.akamaihd.net/768x768/0286567TA8.jpg' },
    { id: 2, nome: 'Camiseta Palmeiras', preco: 99, descricao: 'Camisa Leve',imagem: 'https://imgcentauro-a.akamaihd.net/660x660/9974NA42A2.jpg' },
    { id: 3, nome: 'Boné Puma', preco: 79, imagem: 'https://images.puma.com/image/upload/f_auto,q_auto,w_600,b_rgb:FAFAFA/global/026609/01/fnd/BRA/fmt/png' },
    { id: 4, nome: 'Jaqueta', preco: 279, descricao:'Jaqueta quente', imagem: 'https://images.tcdn.com.br/img/img_prod/1303097/jaqueta_nike_dri_fit_epic_knit_masculina_91439_variacao_342603_1_880b92393ceeef212f17279c9a0d60e3.jpg'}
  
  ];

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.produto = this.produtos.find(p => p.id === id);
  }
}