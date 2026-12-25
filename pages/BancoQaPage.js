export class BancoQaPage {
  constructor(page) {
    this.page = page;
    this.botaoAcessarBancoQa = page.locator('.module-card', {hasText:'Banco QA'}).getByRole('button', {name: 'Acessar'})
    this.inserirValor = page.getByLabel('Valor do depósito')
    this.botaoAdicionarSaldo = page.locator('.form-container', {hasText: 'Adicionar saldo'}).getByRole('button', {name: 'Adicionar saldo'})
    this.mensagemConfirmacao = page.getByText('Saldo adicionado com sucesso.');  }

  async abrir(){
    await this.botaoAcessarBancoQa.click();
  }

  async preencherValor(){
    await this.inserirValor.fill('100');
  }

  async depositarValor(){
    await this.botaoAdicionarSaldo.click(); 
  }
}

