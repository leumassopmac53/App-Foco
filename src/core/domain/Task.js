import DomainError from '#errors/Domain-error.js'

/**
 * Represents a task with a title, points and completion status.
 *
 * @class
 *
 * @property {string} id - Unique task identifier.
 * @property {string} title - Task title (maximum 50 characters).
 * @property {number} points - Points awarded for completing the task (0–1000).
 * @property {boolean} completed - Task completion status.
 *
 * @param {Object} task - Task data.
 * @param {string} task.id - Unique task identifier.
 * @param {string} task.title - Task title.
 * @param {number} task.points - Points awarded for completing the task.
 * @param {boolean} task.completed - Initial completion status.
 *
 * @throws {DomainError} If the input data violates the validation rules.
 *
 * @method complete
 * @returns {boolean} True if the task was completed, false if already completed.
 *
 * @method incomplete
 * @returns {boolean} True if the task was marked incomplete, false if already incomplete.
 *
 * @method #inputValidation
 * @throws {DomainError} If the input is invalid.
 */

export default class Task {
  #id
  #title
  #points
  #completed
  
  constructor(task, pointsMax) {
    this.#inputValidation(task, pointsMax)

    const { id, title, points, completed } = task

    this.#id = id
    this.#title = title
    this.#points = points
    this.#completed = completed
  }


  // INPUT VALIDATION
  #inputValidation(task, pointsMax) {
    function validateType(vari, type, n) {
      if (typeof vari !== type) throw new DomainError(n)
    }

    function validateLength(vari, length, n) {
      if (vari.trim().length > length) throw new DomainError(n)
      else if (vari.length === 0) throw new DomainError(n)
    }

    // checks of pointsMax
    if(pointsMax === undefined) throw new DomainError('pointsMax no defined')
    
    if(
      typeof pointsMax !== 'number' ||
      !Number.isFinite(pointsMax)
    ) throw DomainError(`${pointsMax} isn't a number`)

    // check whether task is an object
    if (typeof task !== 'object') throw new DomainError("Not an Object")
    if (Array.isArray(task)) throw new DomainError("Not an Object")
    if (task === null) throw new DomainError("Not an Object")

    const { id, title, points, completed } = task

    // check whether task contains properties not alloweds
    for (let k of Object.keys(task)) {
      if (!['id', 'title', 'points', 'completed'].includes(k)) throw new DomainError(`Property out of scope`)
    }

    // type validations 
    validateType(id, 'string', "Invalid property type: id")

    validateType(title, 'string', "Invalid property type: title")

    validateType(points, 'number', "Invalid property type: points")
    if (!Number.isFinite(points)) throw new DomainError("Points is not a number")
    if (points < 0) throw new DomainError("Invalid points value")

    validateType(completed, 'boolean', "Invalid property type: completed")

    // length validations
    validateLength(id, 100, "Property length is too large: id")
    validateLength(title, 50, "Property length is too large: title")
    if (points > pointsMax) throw new DomainError("Property length is too large: points")
  }

  
  // METHODS
  complete() {
    if (this.#completed) return false

    this.#completed = true
    return true
  }

  incomplete() {
    if (!this.#completed) return false

    this.#completed = false
    return true
  }

  
  // GETTERS
  get id() {
    return this.#id
  }

  get title() {
    return this.#title
  }

  get points() {
    return this.#points
  }

  get completed() {
    return this.#completed
  }
}
