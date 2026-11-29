# Complete Task Use Case

## Descrição do Caso de Uso

O caso de uso `complete-task` é responsável por finalizar uma tarefa existente e transformar seus pontos em uma recompensa creditada na conta do usuário. Ele atua como o elo entre a execução de uma atividade (representada pela entity `Task`) e o ganho de pontos no sistema (gerenciado pela entity `PointAccount`).

Este caso de uso implementa a regra de negócio que converte esforço em recompensa: quando uma task é marcada como concluída, seus pontos são automaticamente adicionados ao saldo da PointAccount e a tarefa é removida do repositório, liberando-a para sempre. É o principal mecanismo de progressão do sistema.

## Fluxo de Execução

1. **Validação do Repositório** — O caso de uso valida se o repositório fornecido é uma instância válida da classe `Repository`. Se não for, retorna imediatamente com erro.
2. **Busca da Tarefa** — A tarefa é recuperada do repositório pelo seu identificador (`id`). Se a tarefa não existir ou ocorrer um erro na busca, o fluxo é encerrado.
3. **Marcação como Concluída** — A entity `Task` é instanciada com os dados recuperados e o método `complete()` é invocado para marcar a tarefa como finalizada. Se a tarefa já estiver concluída previamente, a operação falha.
4. **Crédito de Pontos** — Os pontos da tarefa são adicionados à `PointAccount` via o método `credit()`. Se o valor ultrapassar o limite máximo de crédito ou o `maxBalance`, o débito é recusado.
5. **Persistência do Novo Saldo** — A conta atualizada (com o novo balance) é salva de volta no repositório, garantindo que a modificação seja permanente.
6. **Remoção da Tarefa** — A tarefa completada é removida do repositório, pois não mais necessita ser rastreada.
7. **Retorno de Sucesso** — Todas as etapas foram concluídas com sucesso, indicando que a tarefa foi finalizada e os pontos foram creditados.

## Regras de Negócio

- A **task deve existir** no repositório para ser concluída; tarefas inexistentes geram falha imediata.
- A **task não pode estar já concluída** — tentar completar uma tarefa que já tem o status `completed` igual a `true` resulta em erro, evitando duplicidade de pontos.
- Os **pontos da tarefa devem caber nos limites da conta** — se os pontos excedem o `maxCredit` ou fazem o saldo ultrapassar o `maxBalance`, o crédito é negado.
- O **saldo mínimo da conta deve ser respeitado** — embora créditos aumentam o saldo, as restrições do `maxBalance` atuam como proteção contra valores excessivos.
- A tarefa, após conclusão, é **permanentemente removida** do repositório — não há reversão deste processo.
- O **repositório é a fonte única de verdade** — todas as leituras e escritas passam exclusivamente por ele.

## Parâmetros

| Parâmetro    | Tipo     | Obrigatório | Descrição                                       |
|--------------|----------|-------------|-------------------------------------------------|
| `id`         | String   | Sim         | Identificador único da tarefa a ser concluída   |
| `repository` | Object   | Sim         | Instância da classe Repository para persistência|

## Retorno

Sempre retorna um objeto com estrutura uniforme:

### Sucesso

```json
{
  "ok": true,
  "message": "completed"
}
```

### Falhas Possíveis

| Situação                      | Valor de `ok` | Mensagem                                      |
|-------------------------------|---------------|-----------------------------------------------|
| Repositório inválido          | `false`       | `"repository invalid"`                        |
| Tarefa já concluída           | `false`       | `"task was complete"`                         |
| Pontos fora dos limites da conta | `false`    | `"task points value out scope"`               |
| Erro de domínio               | `false`       | Mensagem descritiva do DomainError            |
| Erro de repositório           | `false`       | Mensagem descritiva do RepositoryError        |

## Dependências

- **Task Entity** — Utilizada para instanciar e modificar o status da tarefa.
- **PointAccount Entity** — Utilizada para executar o crédito de pontos e persistir o novo saldo.
- **Repository** — Responsável por buscar a tarefa, ler/gravar a conta de pontos e remover a tarefa.
- **DomainError** — Captura erros de validação de domínio durante a execução.
- **RepositoryError** — Captura erros de persistência gerados pelo repositório.
