import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Sobre } from './sobre/sobre';
import { Disciplinas} from './disciplinas/disciplinas';
import { Projetos } from './projetos/projetos';
import { Contato } from './contato/contato';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [{ path: '', component: Home}, 
    { path: 'home', component: Home },
    { path: 'sobre', component: Sobre },
    { path: 'disciplinas', component: Disciplinas},
    { path: 'projetos', component: Projetos },
    { path: 'contato', component: Contato },
    { path: 'dashboard', component: Dashboard },
    { path: '**', redirectTo: 'home'}];