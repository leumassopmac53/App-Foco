import DomainError from '#errors/Domain-error.js'

/**
 * Represents a product that can be purchased using points.
 *
 * @class
 *
 * @property {string} id - Unique product identifier.
 * @property {string} name - Product name (maximum 50 characters).
 * @property {number} points - Points required to purchase the product (0–100).
 * @property {string} description - Product description (maximum 150 characters).
 * @property {string} category - Product category (maximum 20 characters).
 *
 * @param {Object} product - Product data.
 * @param {string} product.id - Unique product identifier.
 * @param {string} product.name - Product name.
 * @param {number} product.points - Points required to purchase the product.
 * @param {string} product.description - Product description.
 * @param {string} product.category - Product category.
 *
 * @throws {DomainError} If the input data violates the product validation rules.
 *
 * @method setName
 * @param {string} i - New product name.
 * @returns {boolean} True if the name was updated, otherwise false.
 *
 * @method setDescription
 * @param {string} i - New product description.
 * @returns {boolean} True if the description was updated, otherwise false.
 *
 * @method setCategory
 * @param {string} i - New product category.
 * @returns {boolean} True if the category was updated, otherwise false.
 *
 * @method setPoints
 * @param {number} points - New product price in points.
 * @returns {boolean} True if the points were updated, otherwise false.
 *
 * @method #inputValidation
 * @throws {DomainError} If the product data is invalid.
 */

class Product {
  #id
  #name
  #points
  #description
  #category

  #pointsMax

  
  constructor(product, pointsMax) {
    this.#inputValidation(product, pointsMax)

    const { id, name, points, description, category } = product

    this.#id = id
    this.#name = name
    this.#points = points
    this.#category = category
    this.#description = description
    
    this.#pointsMax = pointsMax
  }

  
  // INPUT VALIDATION
  #inputValidation(product, pointsMax) {
    function validateType(o, t, m) {
      if (typeof o !== t) throw new DomainError(m)
    }

    function validateLength(o, l, m) {
      if (o.trim().length > l) throw new DomainError(m)
      else if (o.length === 0) throw new DomainError(m)
    }

    // checkes of Points
    if(pointsMax === undefined) throw new DomainError('pointsMax is undefined')
    
    if(
      typeof pointsMax !== 'number' ||
      !Number.isFinite(pointsMax)
    ) throw new DomainError(`pointsMax isn't a number`)

    if(pointsMax < 0) throw new DomainError(`pointsMax cannot be negative`)

    // check whether product is an object
    if (typeof product !== 'object') throw new DomainError('Not an object')
    if (Array.isArray(product)) throw new DomainError('Not an object')
    if (product === null) throw new DomainError('Not an object')

    const { id, name, points, description, category } = product

    // check whether product contains properties not alloweds
    for (let k of Object.keys(product)) {
      if (!['id', 'name', 'description', 'category', 'points'].includes(k)) throw new DomainError('Property out of scope')
    }

    // type validations
    validateType(id, 'string', 'Invalid property type: id')

    validateType(name, 'string', 'Invalid property type: name')

    validateType(points, 'number', 'Invalid property type: points')
    if (!Number.isFinite(points)) throw new DomainError('Invalid property type: points')
    if (points === null) throw new DomainError('Invalid property type: points')

    validateType(description, 'string', 'Invalid property type: description')

    validateType(category, 'string', 'Invalid property type: category')

    // length validations
    validateLength(id, 100, 'Property length is too large: id')

    validateLength(name, 50, 'Property length is too large: name')

    validateLength(category, 20, 'Property length is too large: category')

    validateLength(description, 150, 'Property length is too large: description')

    // check whether points quantity is on allow range
    if (points > pointsMax) throw new DomainError('Property value out of scope: points')
  }

  
  // METHODS
  setName(i) {
    if (typeof i !== 'string') return false
    if (i.length > 50) return false
    else if (i.trim().length === 0) return false

    this.#name = i
    return true
  }

  setDescription(i) {
    if (typeof i !== 'string') return false
    if (i.length > 150) return false
    else if (i.trim().length === 0) return false

    this.#description = i
    return true
  }

  setCategory(i) {
    if (typeof i !== 'string') return false
    if (i.length > 20) return false
    else if (i.trim().length === 0) return false

    this.#category = i
    return true
  }

  setPoints(points) {
    if (
      typeof points !== 'number' ||
      !Number.isFinite(points) ||
      points > this.#pointsMax
    ) return false

    this.#points = points
    return true
  }

  
  // GETTERS
  get id() {
    return this.#id
  }

  get name() {
    return this.#name
  }

  get description() {
    return this.#description
  }

  get points() {
    return this.#points
  }

  get category() {
    return this.#category
  }
}

export default Product