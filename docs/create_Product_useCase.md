# Create Product Use Case

## Descrição do Caso de Uso

O caso de uso `create-product` é responsável por registrar um novo produto no catálogo disponível para aquisição pelo usuário. Ele recebe os dados completos de um produto — identificadores, nome, preço em pontos, descrição e categoria — e o persiste no repositório para que esteja disponível posteriormente para ser vendido.

Este caso de uso implementa a regra de negócio de expansão do catálogo, permitindo que novos itens sejam adicionados dinamicamente ao sistema. Cada produto criado se torna elegível para compra via o caso de uso `sell-product`, iniciando seu ciclo de vida dentro da economia interna de pontos.

## Fluxo de Execução

1. **Instanciação da Entity** — Os dados recebidos são utilizados para criar uma instância completa da entity `Product`. Durante a construção, todas as validações de tipo, formato e restrições de tamanho são aplicadas automaticamente.
2. **Extração dos Dados** — Após a validação bem-sucedida pela entity, os campos do produto são extraídos individualmente (id, name, points, description, category).
3. **Persistência no Repositório** — O produto completo é enviado ao repositório através do método `add()`, tornando-o parte do catálogo ativo do sistema.
4. **Retorno de Sucesso** — A operação é finalizada com sucesso, confirmando que o produto foi registrado.

## Regras de Negócio

- Todos os campos obrigatórios devem estar presentes e válidos na criação: `id`, `name`, `points`, `description` e `category`.
- O **preço em pontos** do produto deve respeitar o limite máximo de 100 pontos definido na entity `Product`.
- Não há interação direta com a `PointAccount` neste caso de uso — apenas a inserção do produto no catálogo.
- O **identificador único** do produto não pode ser duplicado; violações tratadas pelo repositório subjacente.
- Produtos criados ficam **automaticamente disponíveis** para venda (`sell-product`) assim que persistidos com sucesso.

## Parâmetros

| Parâmetro    | Tipo     | Obrigatório | Descrição                                         |
|--------------|----------|-------------|---------------------------------------------------|
| `p`          | Object   | Sim         | Objeto contendo todos os campos do produto        |
| `repository` | Object   | Sim         | Instância da classe Repository para persistência  |

### Estrutura do objeto `p`

| Campo         | Tipo     | Obrigatório | Restrição                           |
|---------------|----------|-------------|-------------------------------------|
| `id`          | String   | Sim         | Máximo 100 caracteres               |
| `name`        | String   | Sim         | Máximo 50 caracteres                |
| `points`      | Number   | Sim         | Máximo 100, valor finito            |
| `description` | String   | Sim         | Máximo 150 caracteres               |
| `category`    | String   | Sim         | Máximo 20 caracteres                |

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
| Erro de repositório             | `false`       | Mensagem descritiva do RepositoryError   |

## Dependências

- **Product Entity** — Responsável pela validação estrutural e regras de formato do produto.
- **Repository** — Responsável por adicionar o produto ao armazenamento persistente.
- **DomainError** — Captura erros de validação de domínio.
- **RepositoryError** — Captura erros de persistência gerados pelo repositório.
