import Product from '#domain/Product.js'

/**
 * Deletes a product from the repository using its ID.
 *
 * @param {string} id - The ID of the product to delete.
 * @param {Repository} repository - The repository used to delete the product.
 *
 * @returns {Promise<Object>}
 * The result returned by the repository or an error object.
 *
 * @throws {Error} Rethrows unexpected errors.
 */

export default async function deleteProduct(id, repository) {
  try {
    return await repository.delete(id)
  }
  catch (error) {
    switch (error.name) {
      case 'DomainError':
        return {
          ok: false,
          message: error.message,
          name: error.name
        }

      case 'RepositoryError':
        return {
          ok: false,
          message: error.message,
          name: error.name
        }

      default:
        throw error
    }
  }
}