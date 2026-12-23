import Product from '#domain/Product.js'

/**
 * Creates a product and persists it in the repository.
 *
 * Instantiates a Product from the provided data, extracts its properties,
 * and stores it using the repository.
 *
 * @param {Object} p - The data used to create the product.
 * @param {Repository} repository - The repository used to persist the product.
 *
 * @returns {Promise<{ok: boolean, message: string, name: string}>}
 * Indicates whether the product was successfully created.
 *
 * @throws {Error} Rethrows unexpected errors.
 */

export default async function createProduct(p, repository) {
  try {
    const bank = await repository.getPointAccount()
    
    const product = new Product(p, bank.maxDebit)

    const { id, name, points, category, description } = product

    await repository.add({
      id, name, points, description, category
    })

    return { ok: true, message: '', name: '' }
  }
  catch (erro) {
    switch (erro.name) {
      case 'DomainError':
        return { ok: false, message: erro.message, name: erro.name }
        break

      case 'RepositoryError':
        return { ok: false, message: erro.message, name: erro.name }
        break

      default:
        throw erro
        break
    }
  }
}