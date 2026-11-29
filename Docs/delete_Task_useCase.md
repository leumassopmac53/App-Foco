# Delete Task Use Case

## Descrição do Caso de Uso

O caso de uso `delete-task` é responsável por remover uma tarefa existente do sistema, retirando-a da lista de atividades disponíveis para conclusão. Ele recebe apenas o identificador único da tarefa e delega a exclusão diretamente ao repositório subjacente.

Este caso de uso implementa a regra de negócio de gestão das tarefas ativas, permitindo que tarefas sejam canceladas ou removidas quando não forem mais necessárias. Diferentemente da conclusão via `complete-task` (que remove a tarefa automaticamente após o ganho de pontos), a remoção direta via `delete-task` elimina a tarefa sem qualquer transferência de pontos — representa um cancelamento puro da oportunidade de recompensa.

## Fluxo de Execução

1. **Busca e Remoção** — O caso de uso invoca o método `delete()` do repositório passando o identificador da tarefa.
2. **Delegação Total** — Toda a lógica de localização e exclusão é responsabilidade do repositório; este caso de uso atua como uma camada simples de encaminhamento.
3. **Retorno do Resultado** — O resultado da operação de exclusão (sucesso ou erro) é retornado diretamente pelo repositório.

## Regras de Negócio

- A **tarefa deve existir** no repositório para ser removida com sucesso; tentar excluir uma tarefa inexistente gera falha tratada pelo repositório.
- A exclusão é **irreversível** — uma vez removida, a tarefa não pode ser recuperada.
- Este caso de uso **não transfere pontos** — diferentemente do `complete-task`, não há nenhuma alteração na `PointAccount`. A tarefa simplesmente deixa de existir no sistema.
- Não há interação direta com a `PointAccount` — a remoção não afeta saldos existentes.
- Tarefas já concluídas (`complete-task`) não podem ser excluídas pois foram removidas automaticamente ao serem completadas.

## Parâmetros

| Parâmetro    | Tipo     | Obrigatório | Descrição                                     |
|--------------|----------|-------------|-----------------------------------------------|
| `id`         | String   | Sim         | Identificador único da tarefa a ser removida  |
| `repository` | Object   | Sim         | Instância da classe Repository para persistência |

## Retorno

O retorno é delegado diretamente pelo repositório, mantendo estrutura coerente:

### Sucesso

```json
{
  "ok": true,
  "message": "task deleted"
}
```

### Falhas Possíveis

| Situação                        | Valor de `ok` | Mensagem                                 |
|---------------------------------|---------------|------------------------------------------|
| Tarefa não encontrada           | `false`       | Mensagem descritiva do RepositoryError   |
| Erro genérico                   | `false`       | Mensagem descritiva do DomainError       |

## Dependências

- **Repository** — Responsável por localizar e remover a tarefa do armazenamento persistente.
- **DomainError** — Captura erros de validação de domínio.
- **RepositoryError** — Captura erros de persistência gerados pelo repositório.
