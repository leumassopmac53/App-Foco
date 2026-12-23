import PointAccount from '#domain/PointAccount.js'
import Task from '#domain/Task.js'
import Repository from '#repository'

/**
 * Completes a task and credits its points to the user's point account.
 *
 * Retrieves the task and point account, validates the task completion,
 * credits the corresponding points, deletes the completed task, and
 * updates the point account in the repository.
 *
 * @param {string} id - The ID of the task to complete.
 * @param {Repository} repository - The repository used to access and update data.
 *
 * @returns {Promise<{ok: boolean, message: string, name?: string}>}
 * Indicates whether the task was successfully completed.
 *
 * @throws {Error} Rethrows unexpected errors.
 */

export default async function completeTask(id, repository) {
  try {
    if (!(repository instanceof Repository)) return { ok: false, message: 'repository invalid' }

    const account = new PointAccount(await repository.getPointAccount())

    const t = await repository.findById(id)

    if (!t.ok) return t

    const task = new Task(t.content, account.maxCredit)

    if (!task.complete()) return { ok: false, message: 'task was complete' }

    if (!account.credit(task.points)) return { ok: false, message: 'task points value out scope' }

    await repository.delete(id)

    const { balance, maxBalance, minBalance, maxCredit, maxDebit } = account
    await repository.setPointAccount({
      balance,
      maxBalance,
      minBalance,
      maxCredit,
      maxDebit
    })

    return { ok: true, message: 'completed' }
  }

  catch (erro) {
    switch (erro.name) {
      case 'DomainError':
        return {
          ok: false,
          name: erro.name,
          message: erro.message
        }
        break

      case 'RepositoryError':
        return {
          ok: false,
          name: erro.name,
          message: erro.message
        }
        break

      default:
        throw erro
    }
  }
}