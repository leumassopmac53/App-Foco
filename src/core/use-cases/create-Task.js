import Task from '#domain/Task.js'

/**
 * Creates a task using the provided data and stores its properties
 * in the repository.
 *
 * @param {Object} t - The data used to create the task.
 * @param {Repository} repository - The repository used to store the task.
 *
 * @returns {Promise<{ok: boolean, message: string, name: string}>}
 * Indicates whether the task was successfully created.
 *
 * @throws {Error} Rethrows unexpected errors.
 */

export default async function createTask(t, repository) {
  try {
    const bankConfig = await repository.getPointAccount()
    
    const task = new Task(t, bankConfig.maxCredit)

    const { id, title, points, completed } = task

    await repository.add({
      id, title, points, completed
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