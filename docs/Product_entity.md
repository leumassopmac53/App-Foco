# Product Entity

## Descrição do Módulo

A entidade `Product` representa um produto disponível no catálogo do sistema, vinculado a um valor em pontos que define seu custo para aquisição. Cada produto é identificado por um identificador único e possui nome, descrição, categoria e o preço em pontos necessário para sua compra.

Esta entity desempenha um papel fundamental na economia de pontos do sistema. Quando um produto é criado, ele passa a estar disponível para ser comprado (vendido) pelo usuário. A venda de um produto resulta no débito automático dos pontos correspondentes da PointAccount, estabelecendo o ciclo de gasto dentro da economia interna. Produtos podem ser atualizados parcialmente (nome, descrição, categoria, pontos) sem necessidade de remoção, permitindo a gestão dinâmica do catálogo.

## Regras de Negócio

- Um **Produto** só pode ser instanciado com todos os seus campos obrigatórios: `id`, `name`, `points`, `description` e `category`.
- O campo **id** deve ser uma string com comprimento máximo de 100 caracteres, servindo como chave única do produto.
- O campo **name** deve ser uma string não vazia com comprimento máximo de 50 caracteres, representando o nome comercial do produto.
- O campo **points** deve ser um número finito, não nulo e com valor máximo de 100 pontos. Este valor determina quanto será debitado da conta ao comprar o produto.
- O campo **description** deve ser uma string não vazia com comprimento máximo de 150 caracteres, fornecendo informações adicionais sobre o produto.
- O campo **category** deve ser uma string não vazia com comprimento máximo de 20 caracteres, classificando o produto dentro de um grupo temático.
- Não são aceitas propriedades extras além das cinco definidas; tentativas de inserir atributos fora do escopo resultam em erro de validação.
- Os atributos mutáveis (`name`, `description`, `category`, `points`) podem ser atualizados individualmente após a criação, aplicando-se as mesmas restrições de tipo e tamanho definidas na criação.
- O **id** é imutável — não há método setter para o identificador, garantindo a integridade referencial durante todo o ciclo de vida do produto.

## Propriedades

| Propriedade    | Tipo     | Obrigatório | Descrição                                            |
|----------------|----------|-------------|------------------------------------------------------|
| `id`           | String   | Sim         | Identificador único do produto                       |
| `name`         | String   | Sim         | Nome comercial do produto                            |
| `points`       | Number   | Sim         | Preço em pontos para adquirir o produto              |
| `description`  | String   | Sim         | Descrição detalhada do produto                       |
| `category`     | String   | Sim         | Categoria temática à qual o produto pertence          |

## Métodos Públicos

### `setName(i)`

Atualiza o nome do produto. Valida se o valor é uma string válida, não ultrapassa 50 caracteres e não é apenas espaço vazio. Retorna `true` em caso de sucesso ou `false` se a validação falhar.

### `setDescription(i)`

Atualiza a descrição do produto. Valida se o valor é uma string válida, não ultrapassa 150 caracteres e não é apenas espaço vazio. Retorna `true` em caso de sucesso ou `false` se a validação falhar.

### `setCategory(i)`

Atualiza a categoria do produto. Valida se o valor é uma string válida, não ultrapassa 20 caracteres e não é apenas espaço vazio. Retorna `true` em caso de sucesso ou `false` se a validação falhar.

### `setPoints(points)`

Atualiza o preço em pontos do produto. Valida se o valor é um número finito e não excede o limite de 100 pontos. Retorna `true` em caso de sucesso ou `false` se a validação falhar.

## Getters

| Getter        | Tipo     | Descrição                               |
|---------------|----------|-----------------------------------------|
| `id`          | String   | Retornar o identificador do produto     |
| `name`        | String   | Retornar o nome do produto              |
| `points`      | Number   | Retornar o preço em pontos              |
| `description` | String   | Retornar a descrição do produto         |
| `category`    | String   | Retornar a categoria do produto         |
