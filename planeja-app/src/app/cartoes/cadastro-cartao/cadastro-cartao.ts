import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CartaoService } from '../cartao-service';
import { DadosCartaoForm, DetalhesCartao } from '../dados-cartao';

interface CadastroCartaoForm {
  nome: FormControl<String>,
  bandeira: FormControl<String>
}

@Component({
  selector: 'app-cadastro-cartao',
  imports: [ReactiveFormsModule],
  templateUrl: './cadastro-cartao.html',
  styleUrl: './cadastro-cartao.scss',
})
export class CadastroCartao {

  // Ele vai pegar esse formulário e vai tipar para que os campos obedeçam a esse contrato aqui, que é essa interface.
  // Eu boto exclamação para eu dizer que eu vou inicializar mais tarde essa propriedade.
  form!: FormGroup<CadastroCartaoForm>;

  service = inject(CartaoService);

  ngOnInit(): void {
    this.form = new FormGroup<CadastroCartaoForm>({
      nome: new FormControl('', { nonNullable: true, validators: Validators.required }),
      bandeira: new FormControl('', { nonNullable: true, validators: Validators.required })
    });
  }

  handleSubmit() {
    console.log(this.form.value);

    const dadosCartao = this.form.value as DadosCartaoForm;
    this.service.criar(dadosCartao).subscribe({
      next: (response: DetalhesCartao) => {
        console.log('Recebendo a response do servidor: ', response);
      },
      error: (error) => console.log('Ocorreu um erro: ', error)
    });
  }
}
