# Create Task Use Case

## Descrição do Caso de Uso

O caso de uso `create-task` é responsável por registrar uma nova tarefa no sistema, dispon-do-a para que possa ser completada posteriormente pelo usuário. Ele recebe os dados da tarefa — identificadores, título, valor em pontos e estado inicial — e os persiste no repositório.

Este caso de uso implementa a regra de negócio de geração de oportunidades de recompensa. Cada task criada representa uma chance de o usuário ganhar pontos ao concluí-la, alimentando assim o ciclo de entrada de pontos na `PointAccount`. As tarefas constituem a fonte primária de ganho de pontos dentro do ecossistema.

## Fluxo de Execução

1. **Instanciação da Entity** — Os dados recebidos são utilizados para criar uma instância completa da entity `Task`. Durante a construção, todas as validações de tipo, formato e restrições de tamanho são aplicadas automaticamente pela entity.
2. **Extração dos Dados** — Após a validação bem-sucedida pela entity, os campos da tarefa são extraídos individualmente (id, title, points, completed).
3. **Persistência no Repositório** — A tarefa completa é enviada ao repositório através do método `add()`, tornando-a disponível para conclusão via `complete-task`.
4. **Retorno de Sucesso** — A operação é finalizada com sucesso, confirmando que a tarefa foi registrada e está ativa no sistema.

## Regras de Negócio

- Todos os campos obrigatórios devem estar presentes e válidos na criação: `id`, `title`, `points` e `completed`.
- O **valor em pontos** da tarefa deve respeitar o limite máximo de 1000 pontos definido na entity `Task`.
- O campo **completed** inicia como `false` na criação, indicando que a tarefa ainda precisa ser executada.
- Não há interação direta com a `PointAccount` neste caso de uso — a concessão de pontos só ocorre na conclusão (`complete-task`).
- O **identificador único** da tarefa não pode ser duplicado; violações tratadas pelo repositório subjacente.
- Tarefas criadas ficam **automaticamente disponíveis** para conclusão (`complete-task`) assim que persistidas com sucesso.

## Parâmetros

| Parâmetro    | Tipo     | Obrigatório | Descrição                                        |
|--------------|----------|-------------|--------------------------------------------------|
| `t`          | Object   | Sim         | Objeto contendo todos os campos da tarefa        |
| `repository` | Object   | Sim         | Instância da classe Repository para persistência |

### Estrutura do objeto `t`

| Campo       | Tipo    | Obrigatório | Restrição                           |
|-------------|---------|-------------|-------------------------------------|
| `id`        | String  | Sim         | Máximo 100 caracteres               |
| `title`     | String  | Sim         | Máximo 50 caracteres                |
| `points`    | Number  | Sim         | Mínimo 0, Máximo 1000              |
| `completed` | Boolean | Sim         | Valor fixo (inicia como false)      |

## Retorno

Sempre retorna um objeto com estrutura uniforme:

### Sucesso

```json
{
  "ok": true,
  "message": "",
  "name": ""
}
```

### Falhas Possíveis

| Situação                        | Valor de `ok` | Mensagem                                 |
|---------------------------------|---------------|------------------------------------------|
| Campos inválidos ou ausentes    | `false`       | Mensagem descritiva do DomainError       |
| Propriedades fora do escopo     | `false`       | Mensagem descritiva do DomainError       |
| Pontos fora do intervalo        | `false`       | Mensagem descritiva do DomainError       |
| Erro de repositório             | `false`       | Mensagem descritiva do RepositoryError   |

## Dependências

- **Task Entity** — Responsável pela validação estrutural e regras de formato da tarefa.
- **Repository** — Responsável por adicionar a tarefa ao armazenamento persistente.
- **DomainError** — Captura erros de validação de domínio.
- **RepositoryError** — Captura erros de persistência gerados pelo repositório.
