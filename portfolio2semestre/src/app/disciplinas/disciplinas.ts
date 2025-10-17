import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Disciplina {
  id: number;
  nome: string;
  status: 'Cursada' | 'Em Andamento';
}

@Component({
  selector: 'app-disciplinas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './disciplinas.html',
  styleUrls: ['./disciplinas.css']
})
export class Disciplinas implements OnInit {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/disciplinas';

  disciplinas: Disciplina[] = [];
  novaDisciplinaNome: string = '';
  novaDisciplinaStatus: 'Cursada' | 'Em Andamento' = 'Em Andamento';

  disciplinaEmEdicaoId: number | null = null;
  disciplinaEmEdicaoCopia: Disciplina | null = null;

  ngOnInit(): void {
    this.getDisciplinas();
  }

  getDisciplinas(): void {
    this.http.get<Disciplina[]>(this.apiUrl)
      .subscribe(dados => this.disciplinas = dados);
  }

  adicionarDisciplina(): void {
    if (!this.novaDisciplinaNome.trim()) return;

    const novaDisciplina = {
      nome: this.novaDisciplinaNome.trim(),
      status: this.novaDisciplinaStatus
    };

    this.http.post<Disciplina>(this.apiUrl, novaDisciplina)
      .subscribe(disciplinaAdicionada => {
        this.disciplinas.push(disciplinaAdicionada);
        this.novaDisciplinaNome = '';
      });
  }

  excluirDisciplina(idParaExcluir: number): void {
    this.http.delete(`${this.apiUrl}/${idParaExcluir}`)
      .subscribe(() => {
        this.disciplinas = this.disciplinas.filter(d => d.id !== idParaExcluir);
      });
  }

  iniciarEdicao(disciplina: Disciplina): void {
    this.disciplinaEmEdicaoId = disciplina.id;
    this.disciplinaEmEdicaoCopia = { ...disciplina };
  }

  salvarEdicao(): void {
    if (!this.disciplinaEmEdicaoCopia) return;

    const url = `${this.apiUrl}/${this.disciplinaEmEdicaoId}`;
    
    this.http.put<Disciplina>(url, this.disciplinaEmEdicaoCopia)
      .subscribe(disciplinaAtualizada => {
        const index = this.disciplinas.findIndex(d => d.id === this.disciplinaEmEdicaoId);
        if (index !== -1) {
          this.disciplinas[index] = disciplinaAtualizada;
        }
        this.cancelarEdicao();
      });
  }

  cancelarEdicao(): void {
    this.disciplinaEmEdicaoId = null;
    this.disciplinaEmEdicaoCopia = null;
  }
}