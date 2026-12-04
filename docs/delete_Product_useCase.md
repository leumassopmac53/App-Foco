# Delete Product Use Case

## Descrição do Caso de Uso

O caso de uso `delete-product` é responsável por remover um produto existente do catálogo de itens disponíveis para aquisição. Ele recebe apenas o identificador único do produto e delega a exclusão diretamente ao repositório subjacente.

Este caso de uso implementa a regra de negócio de gestão do catálogo, permitindo que produtos sejam retirados de circulação quando necessário. A remoção de um produto o torna indisponível para futuras vendas via `sell-product`, assegurando controle sobre o que está disponível no sistema em qualquer momento.

## Fluxo de Execução

1. **Busca e Remoção** — O caso de uso invoca o método `delete()` do repositório passando o identificador do produto.
2. **Delegação Total** — Toda a lógica de localização e exclusão é responsabilidade do repositório; este caso de uso atua como uma camada simples de encaminhamento.
3. **Retorno do Resultado** — O resultado da operação de exclusão (sucesso ou erro) é retornado diretamente pelo repositório.

## Regras de Negócio

- O **produto deve existir** no repositório para ser removido com sucesso; tentar excluir um produto inexistente gera falha tratada pelo repositório.
- A exclusão é **irreversível** — uma vez removido, o produto não pode ser recuperado.
- Este caso de uso não realiza validações adicionais além das delegadas ao repositório — a integridade é responsabilidade da camada de armazenamento.
- Não há interação direta com a `PointAccount` — a remoção não afeta saldos existentes.
- Produtos já vendidos (`sell-product`) ou nunca criados (`create-product`) geram tratamento adequado conforme a situação do repositório.

## Parâmetros

| Parâmetro    | Tipo     | Obrigatório | Descrição                                      |
|--------------|----------|-------------|------------------------------------------------|
| `id`         | String   | Sim         | Identificador único do produto a ser removido  |
| `repository` | Object   | Sim         | Instância da classe Repository para persistência |

## Retorno

O retorno é delegado diretamente pelo repositório, mantendo estrutura coerente:

### Sucesso

```json
{
  "ok": true,
  "message": "product deleted"
}
```

### Falhas Possíveis

| Situação                        | Valor de `ok` | Mensagem                                 |
|---------------------------------|---------------|------------------------------------------|
| Produto não encontrado          | `false`       | Mensagem descritiva do RepositoryError   |
| Erro genérico                   | `false`       | Mensagem descritiva do DomainError       |

## Dependências

- **Repository** — Responsável por localizar e remover o produto do armazenamento persistente.
- **DomainError** — Captura erros de validação de domínio.
- **RepositoryError** — Captura erros de persistência gerados pelo repositório.
