import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';

interface Disciplina {
  id: number;
  nome: string;
  status: 'Cursada' | 'Em Andamento';
}

interface Projeto {
  id: number;
  titulo: string;
  descricao: string;
  link?: string;
  tecnologias?: string[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  private http = inject(HttpClient);
  private disciplinasApiUrl = 'http://localhost:3000/disciplinas';
  private projetosApiUrl = 'http://localhost:3000/projetos';

  numeroDisciplinas: number = 0;
  numeroProjetos: number = 0;
  
  tecnologiasMaisUsadas: { nome: string, count: number }[] = [];

  ngOnInit(): void {
    this.carregarEstatisticas();
  }

  carregarEstatisticas(): void {
    const disciplinas$ = this.http.get<Disciplina[]>(this.disciplinasApiUrl);
    const projetos$ = this.http.get<Projeto[]>(this.projetosApiUrl);

    forkJoin([disciplinas$, projetos$]).subscribe(
      ([disciplinas, projetos]) => {
        this.numeroDisciplinas = disciplinas.length;
        this.numeroProjetos = projetos.length;
        this.calcularTecnologiasMaisUsadas(projetos);
      }
    );
  }

  calcularTecnologiasMaisUsadas(projetos: Projeto[]): void {
    const contagem = new Map<string, number>();
    
    const todasAsTecnologias = projetos.flatMap(p => p.tecnologias || []);

    for (const tec of todasAsTecnologias) {
      contagem.set(tec, (contagem.get(tec) || 0) + 1);
    }
    
    this.tecnologiasMaisUsadas = Array.from(contagem.entries())
      .map(([nome, count]) => ({ nome, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  }
}