# PointAccount Entity

## Descrição do Módulo

A entidade `PointAccount` representa a conta de pontos de um usuário, funcionando como a moeda central de toda a economia interna do sistema. Ela armazena o saldo atual e controla os limites máximos e mínimos que esse saldo pode alcançar, além de definir restrições para as operações de crédito (entrada de pontos) e débito (saída de pontos).

Esta entity é o coração do mecanismo de recompensas e gastos: recebe os pontos concedidos ao completar uma tarefa (`complete-task`) e perde pontos quando um produto é adquirido (`sell-product`). Todas as transações passam por ela, garantindo consistência nos saldos e prevenindo situações como saldo negativo ou valores acima do permitido. A PointAccount atua como validadora financeira em cada operação monetária do domínio.

## Regras de Negócio

- Uma **PointAccount** só pode ser criada com um objeto de configuração contendo todas as cinco propriedades obrigatórias: `balance`, `maxBalance`, `minBalance`, `maxDebit` e `maxCredit`.
- Não são permitidas propriedades extras além das cinco definidas; qualquer atributo fora do escopo gera erro de validação.
- O campo **balance** representa o saldo atual da conta e deve ser um número válido inicializado na construção da instância.
- O campo **maxBalance** define o limite superior do saldo — nenhuma operação de crédito pode fazer o saldo exceder este valor.
- O campo **minBalance** define o limite inferior do saldo — nenhuma operação de débito pode deixar o saldo abaixo deste valor, protegendo contra saldos negativos excessivos.
- O campo **maxDebit** estabelece o valor máximo que pode ser debitado de uma única vez. Tentativas de débito acima desse limite são rejeitadas.
- O campo **maxCredit** estabelece o valor máximo que pode ser creditado de uma única vez. Tentativas de crédito acima desse limite são rejeitadas.
- Ambos os métodos (`debit` e `credit`) recusam valores que não sejam números, valores infinitos (NaN), valores negativos ou zero.
- O saldo nunca pode ficar abaixo do `minBalance` durante um débito nem ultrapassar o `maxBalance` durante um crédito.

## Propriedades

| Propriedade   | Tipo   | Obrigatório | Descrição                                         |
|---------------|--------|-------------|---------------------------------------------------|
| `balance`     | Number | Sim         | Saldo atual da conta                              |
| `maxBalance`  | Number | Sim         | Limite máximo permitido para o saldo              |
| `minBalance`  | Number | Sim         | Limite mínimo permitido para o saldo              |
| `maxDebit`    | Number | Sim         | Valor máximo que pode ser debitado por operação   |
| `maxCredit`   | Number | Sim         | Valor máximo que pode ser creditado por operação  |

## Métodos Públicos

### `debit(amount)`

Realiza um débito (redução) no saldo da conta. Valida se o valor fornecido é um número positivo, não excede o limite de débito máximo e não resulta em saldo inferior ao `minBalance`. Retorna `true` se a operação for concluída com sucesso ou `false` se alguma regra for violada.

### `credit(amount)`

Realiza um crédito (aumento) no saldo da conta. Valida se o valor fornecido é um número positivo, não excede o limite de crédito máximo e não resulta em saldo superior ao `maxBalance`. Retorna `true` se a operação for concluída com sucesso ou `false` se alguma regra for violada.

## Getters

| Getter       | Tipo   | Descrição                                     |
|--------------|--------|-----------------------------------------------|
| `balance`    | Number | Retornar o saldo atual                        |
| `maxDebit`   | Number | Retornar o limite máximo de débito            |
| `maxCredit`  | Number | Retornar o limite máximo de crédito           |
| `maxBalance` | Number | Retornar o limite máximo do saldo             |
| `minBalance` | Number | Retornar o limite mínimo do saldo             |
