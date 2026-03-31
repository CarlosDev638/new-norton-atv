import { Routes } from '@angular/router';
import { VitrineComponent } from './vitrine/vitrine';
import { CadastroComponent } from './cadastro/cadastro';
import { DetalheProdutoComponent } from './detalhe-produto/detalhe-produto';

export const routes: Routes = [
  { path: '', component: VitrineComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'produto/:id', component: DetalheProdutoComponent }
];