export class BancoQaPage {
  constructor(page) {
    this.page = page;
    this.botaoBancoQa = page.locator('.module-card', {hasText:'Banco QA'}).getByRole('button', {name: 'Acessar'})
    this.inserirValor = page.locator('label', {hasText: 'Valor do depósito'}).locator('input')
    this.botaoAdicionarSaldo = page.locator('.form-container', {hasText: 'Adicionar saldo'}).getByRole('button', {name: 'Adicionar saldo'})
    this.mensagemConfirmacao = page.locator('.success-message', {hasText: 'Saldo adicionado com sucesso.'})
  }

  async abrir(){
    await this.botaoBancoQa.click();
  }

  async preencherValor(){
    await this.inserirValor.fill('100');
  }

  async depositarValor(){
    await this.botaoAdicionarSaldo.click(); 
  }
}

