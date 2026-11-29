# Task Entity

## Descrição do Módulo

A entidade `Task` representa uma tarefa no sistema, sendo um dos pilares centrais para a gestão de atividades e recompensas por pontos. Cada tarefa possui um identificador único, um título, um valor em pontos que define sua importância ou complexidade, e um estado que indica se foi concluída ou não.

Esta entity atua como o principal objeto de trabalho dentro do domínio, servindo como ponte entre a execução de atividades e a concessão de pontos na conta do usuário. Quando uma task é completada com sucesso, seus pontos são creditados automaticamente na PointAccount, integrando-se ao ciclo de recompensas do sistema.

## Regras de Negócio

- Uma **Task** só pode ser criada com todos os seus campos obrigatórios preenchidos: `id`, `title`, `points` e `completed`.
- O campo **id** deve ser uma string única com comprimento máximo de 100 caracteres.
- O campo **title** deve ser uma string com comprimento máximo de 50 caracteres, descrevendo a tarefa.
- O campo **points** deve ser um número inteiro não negativo (mínimo 0) e maior ou igual a zero, com limite máximo de 1000 pontos por tarefa. Este valor define a recompensa atribuída ao completar a tarefa.
- O campo **completed** deve ser um booleano que inicia como `false` e reflete o status da tarefa.
- Não são permitidos campos extras além dos definidos; qualquer propriedade fora do escopo gera um erro de validação.
- Uma tarefa **concluída** não pode ser marcada novamente como concluída — a operação retorna `false`.
- Uma tarefa **pendente** pode voltar ao estado de incompleta, permitindo reverter o status caso seja necessário.
- Após a conclusão via caso de uso `complete-task`, a tarefa é removida do repositório, liberando espaço para novas tarefas.

## Propriedades

| Propriedade   | Tipo    | Obrigatório | Descrição                                              |
|---------------|---------|-------------|--------------------------------------------------------|
| `id`          | String  | Sim         | Identificador único da tarefa                          |
| `title`       | String  | Sim         | Título descritivo da tarefa                            |
| `points`      | Number  | Sim         | Valor em pontos concedido ao completar a tarefa        |
| `completed`   | Boolean | Sim         | Estado atual da tarefa (pendente ou concluída)         |

## Métodos Públicos

### `complete()`

Marca a tarefa como concluída. Retorna `true` se a operação for bem-sucedida e `false` se a tarefa já estiver concluída. Esta ação dispara o processo de conversão da tarefa em recompensa de pontos.

### `incomplete()`

Reverte o status da tarefa para pendente. Retorna `true` se a tarefa estava concluída e foi revertida com sucesso, ou `false` se a tarefa já era pendente.

## Getters

| Getter      | Tipo    | Descrição                              |
|-------------|---------|----------------------------------------|
| `id`        | String  | Retornar o identificador da tarefa     |
| `title`     | String  | Retornar o título da tarefa            |
| `points`    | Number  | Retornar o valor em pontos da tarefa   |
| `completed` | Boolean | Retornar o status de conclusão         |
