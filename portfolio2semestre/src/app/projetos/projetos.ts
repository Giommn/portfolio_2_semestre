import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Projeto {
  id: number;
  titulo: string;
  descricao: string;
  link?: string;
  tecnologias?: string[];
}

@Component({
  selector: 'app-projetos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projetos.html',
  styleUrls: ['./projetos.css']
})
export class Projetos implements OnInit {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/projetos';

  projetos: Projeto[] = [];
  
  novoProjeto: Omit<Projeto, 'id'> = {
    titulo: '',
    descricao: '',
    link: '',
    tecnologias: []
  };

  projetoEmEdicaoId: number | null = null;
  projetoEmEdicaoCopia: Projeto | null = null;

  todasTecnologias: string[] = [
    'Angular', 'TypeScript', 'Node.js', 'Express',
    'JavaScript', 'HTML5', 'CSS3', 'Python',
    'Flask', 'Pandas', 'SQL', 'Git', 'GitHub', 'React'
  ];
  
  ngOnInit(): void {
    this.getProjetos();
  }

  get tecnologiasDisponiveis(): string[] {
    const tecnologiasSelecionadas = this.novoProjeto.tecnologias || [];
    return this.todasTecnologias.filter(t => !tecnologiasSelecionadas.includes(t));
  }
  
  get tecnologiasDisponiveisEdicao(): string[] {
    if (!this.projetoEmEdicaoCopia) {
      return this.todasTecnologias;
    }
    const tecnologiasSelecionadas = this.projetoEmEdicaoCopia.tecnologias || [];
    return this.todasTecnologias.filter(t => !tecnologiasSelecionadas.includes(t));
  }

  adicionarTecnologia(tec: string): void {
    if (tec && this.novoProjeto.tecnologias && !this.novoProjeto.tecnologias.includes(tec)) {
      this.novoProjeto.tecnologias.push(tec);
    }
  }

  removerTecnologia(tec: string): void {
    if (this.novoProjeto.tecnologias) {
      this.novoProjeto.tecnologias = this.novoProjeto.tecnologias.filter(t => t !== tec);
    }
  }

  adicionarTecnologiaEdicao(tec: string): void {
    if (tec && this.projetoEmEdicaoCopia && this.projetoEmEdicaoCopia.tecnologias && !this.projetoEmEdicaoCopia.tecnologias.includes(tec)) {
      this.projetoEmEdicaoCopia.tecnologias.push(tec);
    }
  }
  
  removerTecnologiaEdicao(tec: string): void {
    if (this.projetoEmEdicaoCopia && this.projetoEmEdicaoCopia.tecnologias) {
      this.projetoEmEdicaoCopia.tecnologias = this.projetoEmEdicaoCopia.tecnologias.filter(t => t !== tec);
    }
  }

  getProjetos(): void {
    this.http.get<Projeto[]>(this.apiUrl)
      .subscribe(dados => this.projetos = dados);
  }

  adicionarProjeto(): void {
    if (!this.novoProjeto.titulo.trim() || !this.novoProjeto.descricao.trim()) return;

    this.http.post<Projeto>(this.apiUrl, this.novoProjeto)
      .subscribe(projetoAdicionado => {
        this.projetos.push(projetoAdicionado);
        this.novoProjeto = { titulo: '', descricao: '', link: '', tecnologias: [] };
      });
  }

  excluirProjeto(idParaExcluir: number): void {
    this.http.delete(`${this.apiUrl}/${idParaExcluir}`)
      .subscribe(() => {
        this.projetos = this.projetos.filter(p => p.id !== idParaExcluir);
      });
  }

  iniciarEdicao(projeto: Projeto): void {
    this.projetoEmEdicaoId = projeto.id;
    this.projetoEmEdicaoCopia = { 
      ...projeto,
      tecnologias: [...(projeto.tecnologias || [])]
    };
  }

  salvarEdicao(): void {
    if (!this.projetoEmEdicaoCopia) return;

    const url = `${this.apiUrl}/${this.projetoEmEdicaoId}`;
    
    this.http.put<Projeto>(url, this.projetoEmEdicaoCopia)
      .subscribe(projetoAtualizado => {
        const index = this.projetos.findIndex(p => p.id === this.projetoEmEdicaoId);
        if (index !== -1) {
          this.projetos[index] = projetoAtualizado;
        }
        this.cancelarEdicao();
      });
  }

  cancelarEdicao(): void {
    this.projetoEmEdicaoId = null;
    this.projetoEmEdicaoCopia = null;
  }
}