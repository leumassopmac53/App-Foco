import Task from '#domain/Task.js'

/**
 * Deletes a task from the repository using its ID.
 *
 * @param {string} id - The ID of the task to delete.
 * @param {Repository} repository - The repository used to delete the task.
 *
 * @returns {Promise<Object>}
 * The result returned by the repository or an error object.
 *
 * @throws {Error} Rethrows unexpected errors.
 */

export default async function deleteTask(id, repository) {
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
        };

      case 'RepositoryError':
        return {
          ok: false,
          message: error.message,
          name: error.name
        };

      default:
        throw error
    }
  }
}