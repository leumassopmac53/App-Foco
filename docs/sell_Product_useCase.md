# Sell Product Use Case

## Descrição do Caso de Uso

O caso de uso `sell-product` é responsável por processar a venda (aquisição) de um produto pelo usuário, debitando os pontos correspondentes da conta e removendo o produto do catálogo permanentemente. Ele atua como o principal mecanismo de gasto de pontos dentro da economia interna do sistema.

Este caso de uso implementa a regra de negócio que permite ao usuário trocar seus pontos acumulados (via conclusão de tarefas) por produtos disponíveis. É o ciclo inverso do `complete-task`: enquanto aquele adiciona pontos à conta, este subtrai. A venda elimina o produto do repositório após a transação, garantindo que cada item só possa ser adquirido uma vez e mantendo a escassez dentro do ecossistema.

## Fluxo de Execução

1. **Validação do Repositório** — O caso de uso valida se o repositório fornecido é uma instância válida da classe `Repository`. Se não for, retorna imediatamente com erro.
2. **Busca da Conta de Pontos** — A `PointAccount` atual é recuperada do repositório para verificar e ajustar o saldo existente.
3. **Instanciação da Conta** — Os dados da conta são utilizados para criar uma instância completa da entity `PointAccount`, aplicando todas as regras de validação de limites.
4. **Busca do Produto** — O produto a ser vendido é recuperado do repositório pelo seu identificador (`id`). Se o produto não existir ou ocorrer um erro na busca, o fluxo é encerrado.
5. **Instanciação do Produto** — Os dados do produto são utilizados para criar uma instância completa da entity `Product`, validando todos os campos obrigatórios.
6. **Débito dos Pontos** — Os pontos correspondentes ao preço do produto são debitados da `PointAccount` via o método `debit()`. Se o valor ultrapassar o `maxDebit` ou o saldo insuficiente (não pode ficar abaixo do `minBalance`), a compra é cancelada.
7. **Persistência do Novo Saldo** — A conta atualizada (com o novo balance debited) é salva de volta no repositório, garantindo que a modificação seja permanente.
8. **Remoção do Produto** — O produto adquirido é removido do repositório, pois não mais está disponível para outras vendas.
9. **Retorno de Sucesso** — Todas as etapas foram concluídas com sucesso, indicando que a venda foi realizada e os pontos foram debitados.

## Regras de Negócio

- O **produto deve existir** no repositório para ser vendido; produtos inexistentes geram falha imediata.
- A **conta de pontos deve estar válida** — todas as restrições de `maxDebit`, `minBalance`, `maxCredit` e `maxBalance` aplicam-se durante o débito.
- O **saldo mínimo deve ser respeitado** — mesmo após débito, o saldo da conta não pode ficar abaixo do `minBalance`. Se necessário, o débito é recusado.
- O **valor máximo de débito** define quanto pode ser pago por operação única — produtos cujo preço excede o `maxDebit` não podem ser comprados de uma vez.
- Após a venda, o produto é **permanentemente removido** do repositório — não há devolução ou reversão deste processo.
- A tarefa, após conclusão, é **permanentemente removida** do repositório — não há reversão deste processo.
- O **repositório é a fonte única de verdade** — todas as leituras e escritas passam exclusivamente por ele.

## Parâmetros

| Parâmetro    | Tipo     | Obrigatório | Descrição                                         |
|--------------|----------|-------------|---------------------------------------------------|
| `id`         | String   | Sim         | Identificador único do produto a ser vendido      |
| `repository` | Object   | Sim         | Instância da classe Repository para persistência  |

## Retorno

Sempre retorna um objeto com estrutura uniforme:

### Sucesso

```json
{
  "ok": true,
  "message": "sold"
}
```

### Falhas Possíveis

| Situação                            | Valor de `ok` | Mensagem                                 |
|-------------------------------------|---------------|------------------------------------------|
| Repositório inválido                | `false`       | `"repository invalid"`                   |
| Produto não encontrado              | `false`       | Retorno do repository.findById           |
| Débito recusado (saldo/limite)      | `false`       | `"don't debit"`                          |
| Erro de domínio                     | `false`       | Mensagem descritiva do DomainError       |
| Erro de repositório                 | `false`       | Mensagem descritiva do RepositoryError   |

## Dependências

- **Product Entity** — Utilizada para instanciar e validar os dados do produto a ser vendido.
- **PointAccount Entity** — Utilizada para executar o débito de pontos e persistir o novo saldo.
- **Repository** — Responsável por buscar o produto, ler/gravar a conta de pontos e remover o produto.
- **DomainError** — Captura erros de validação de domínio durante a execução.
- **RepositoryError** — Captura erros de persistência gerados pelo repositório.
