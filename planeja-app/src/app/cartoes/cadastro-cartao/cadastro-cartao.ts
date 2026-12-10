import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CartaoService } from '../cartao-service';
import { DadosCartaoForm, DetalhesCartao } from '../dados-cartao';
import { ValidationErrorResponse } from '../../common/validation/validation-error-model';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

interface CadastroCartaoForm {
  nome: FormControl<String>,
  bandeiraCartao: FormControl<String>
}

@Component({
  selector: 'app-cadastro-cartao',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './cadastro-cartao.html',
  styleUrl: './cadastro-cartao.scss',
})
export class CadastroCartao {

  // Ele vai pegar esse formulário e vai tipar para que os campos obedeçam a esse contrato aqui, que é essa interface.
  // Eu boto exclamação para eu dizer que eu vou inicializar mais tarde essa propriedade.
  form!: FormGroup<CadastroCartaoForm>;

  service = inject(CartaoService);
  toast = inject(ToastrService);

  ngOnInit(): void {
    this.form = new FormGroup<CadastroCartaoForm>({
      nome: new FormControl('', { nonNullable: true, validators: Validators.required }),
      bandeiraCartao: new FormControl('', { nonNullable: true, validators: Validators.required })
    });
  }

  isFormInvalid() : boolean {
    if(this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.error('Erro de validação. Verifique os valores informados.');
      return true;
    }
    return false;
  }

  handleSubmit() {
    console.log(this.form.value);

    if(this.isFormInvalid()) {
      return;
    }

    const dadosCartao = this.form.value as DadosCartaoForm;
    this.service.criar(dadosCartao).subscribe({
      next: (response: DetalhesCartao) => {
        console.log('Recebendo a response do servidor: ', response);
        this.toast.success('Cartão cadstrado/atualizado com sucesso!');
      },
      error: (error) => this.onApiError(error)
    });
  }

  private aplicarErrosValidacao(error: ValidationErrorResponse) {
    error.camposInvalidos.forEach(ci => {
      const control = this.form.get(ci.campo);

      if(control) {
        control.setErrors({ apiError: ci.erro });
        control.markAllAsTouched();
      }
    })
  }

  private onApiError(response: any) : void {
    if(response.status === 422) {
      this.aplicarErrosValidacao(response.error);
      this.toast.error('Erro de validação. Verifique os valores informados.');
      return;
    } 

    this.toast.error('Ocorreu um erro ao processar a requisição.');
    console.error(response.error);
  }

}
