import { BancoQaPage } from '../pages/BancoQaPage.js';
import { Given, When, Then } from '../support/bdd.js';
import { expect } from '@playwright/test';

When ('acesso a página Banco QA', async ({ page }) => {
    const bancoQaPage = new BancoQaPage(page);
    await bancoQaPage.abrir();
})

When('preencho o valor desejado', async({ page }) =>{
    const bancoQaPage = new BancoQaPage(page);
    await bancoQaPage.preencherValor('100')
})

When('envio o depósito', async({ page }) =>{
    const bancoQaPage = new BancoQaPage(page);
    await bancoQaPage.depositarValor()
})

Then('devo ver a mensagem "Saldo adicionado com sucesso."', async ({ page }) => {
  const bancoQaPage = new BancoQaPage(page);
  await expect(bancoQaPage.mensagemConfirmacao).toHaveText(
    'Saldo adicionado com sucesso.'
  );
});