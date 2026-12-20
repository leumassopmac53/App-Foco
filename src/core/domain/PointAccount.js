import DomainError from '#errors/Domain-error.js'

/**
 * Represents a point account with configurable balance limits and transaction restrictions.
 *
 * @class
 *
 * @property {number} balance - Current account balance.
 * @property {number} maxBalance - Maximum allowed account balance.
 * @property {number} minBalance - Minimum allowed account balance.
 * @property {number} maxDebit - Maximum amount allowed for a single debit transaction.
 * @property {number} maxCredit - Maximum amount allowed for a single credit transaction.
 *
 * @param {Object} config - Account configuration.
 * @param {number} config.balance - Initial account balance.
 * @param {number} config.maxBalance - Maximum allowed account balance.
 * @param {number} config.minBalance - Minimum allowed account balance.
 * @param {number} config.maxDebit - Maximum allowed debit amount.
 * @param {number} config.maxCredit - Maximum allowed credit amount.
 *
 * @throws {DomainError} If the configuration object is invalid.
 *
 * @method debit
 * @param {number} amount - Amount to subtract from the account balance.
 * @returns {boolean} True if the debit was successful, otherwise false.
 *
 * @method credit
 * @param {number} amount - Amount to add to the account balance.
 * @returns {boolean} True if the credit was successful, otherwise false.
 *
 * @method #inputValidation
 * @param {Object} config - Account configuration to validate.
 * @throws {DomainError} If the configuration is invalid.
 */

export default class PointAccount {
  #balance
  #maxBalance
  #minBalance
  #maxDebit
  #maxCredit


  constructor(config) {
    this.#inputValidation(config)

    const { balance, maxBalance, minBalance, maxDebit, maxCredit } = config

    this.#balance = balance
    this.#maxBalance = maxBalance
    this.#minBalance = minBalance
    this.#maxCredit = maxCredit
    this.#maxDebit = maxDebit
  }

  // INPUT VALIDATION
  #inputValidation(config) {
    // check whether config is an object
    if (
      typeof config !== 'object' ||
      config === null ||
      Array.isArray(config)
    ) throw new DomainError("config isn't object")


    // check whether config contains all the required properties
    if (
      !Object.hasOwn(config, 'balance') ||
      !Object.hasOwn(config, 'minBalance') ||
      !Object.hasOwn(config, 'maxBalance') ||
      !Object.hasOwn(config, 'maxDebit') ||
      !Object.hasOwn(config, 'maxCredit')
    ) throw new DomainError(config, 'invalid')

    // check whether config contains properites not allowed
    for (let k of Object.keys(config)) {
      if (![
        'balance',
        'minBalance',
        'maxBalance',
        'maxCredit',
        'maxDebit'
      ].includes(k)) {
        throw new DomainError(`property ${k} invalid`)
        break
      }
    }
  }

  // METHODS
  debit(amount) {
    if (typeof amount !== 'number') return false
    if (!Number.isFinite(amount)) return false
    if (amount < 0) return false

    if (amount > this.#maxDebit) return false
    if ((this.#balance - amount) < this.#minBalance) return false

    this.#balance -= amount
    return true
  }

  credit(amount) {
    if (typeof amount !== 'number') return false
    if (!Number.isFinite(amount)) return false
    if (amount < 0) return false

    if (amount > this.#maxCredit) return false
    if ((this.#balance + amount) > this.#maxBalance) return false

    this.#balance += amount
    return true
  }

  // GETTERS
  get balance() {
    return this.#balance
  }

  get maxDebit() {
    return this.#maxDebit
  }

  get maxCredit() {
    return this.#maxCredit
  }
  get maxBalance() {
    return this.#maxBalance
  }
  get minBalance() {
    return this.#minBalance
  }
}