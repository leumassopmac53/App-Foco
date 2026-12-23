import RepositoryError from '#errors/Repository-error.js'

export default class Repository {
  async getPointAccount() {
    throw new RepositoryError("Method 'getPointAccount()' must be implemented.")
  }

  async setPointAccount() {
    throw new RepositoryError("Method 'setPointAccount()' must be implemented.")
  }

  async add() {
    throw new RepositoryError("Method 'add()' must be implemented.")
  }

  async save() {
    throw new RepositoryError("Method 'save()' must be implemented.")
  }

  async findById(id) {
    throw new RepositoryError("Method 'findById()' must be implemented.")
  }

  async findAll() {
    throw new RepositoryError("Method 'findAll()' must be implemented.")
  }

  async delete() {
    throw new RepositoryError("Method 'delete()' must be implemented.")
  }
}
