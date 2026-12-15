
import Repository from '#repository'
import openDataBase from '../openDataBase.js'

const productRepository = new Repository()

productRepository.setPointAccount = async (balance) => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('pointAccounts', 'readwrite')
  const store = transaction.objectStore('pointAccounts')

  return new Promise((resolve, reject) => {
    const request = store.get('main')

    request.onsuccess = () => {
      const account = request.result

      if (!account) {
        reject(new Error('Point account not found'))
        return
      }

      const update = store.put({...balance, id: 'main'})

      update.onsuccess = () => resolve(update.result)
      update.onerror = () => reject(update.error)
    }

    request.onerror = () => reject(request.error)
  })
}

productRepository.getPointAccount = async () => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('pointAccounts', 'readonly')
  const store = transaction.objectStore('pointAccounts')

  return new Promise((resolve, reject) => {
    const request = store.get('main')

    request.onsuccess = () => {
      const {id, ...balance} = request.result
      
      resolve(balance)
    }

    request.onerror = () => reject(request.error)
  })
}

productRepository.findAll = async () => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('products', 'readonly')
  const store = transaction.objectStore('products')

  return new Promise((resolve, reject) => {
    const request = store.getAll()
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

productRepository.add = async (product) => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('products', 'readwrite')
  const store = transaction.objectStore('products')

  return new Promise((resolve, reject) => {
    const request = store.add(product)

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

productRepository.findById = async (id) => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('products', 'readonly')
  const store = transaction.objectStore('products')

  return new Promise((resolve, reject) => {
    const request = store.get(id)
    request.onsuccess = () => resolve({ok: true, content: request.result})
    request.onerror = () => reject(request.error)
  })
}

productRepository.save = async (product) => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('products', 'readwrite')
  const store = transaction.objectStore('products')

  return new Promise((resolve, reject) => {
    const request = store.put(product)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

productRepository.delete = async (id) => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('products', 'readwrite')
  const store = transaction.objectStore('products')

  return new Promise((resolve, reject) => {
    const request = store.delete(id)
    request.onsuccess = () => resolve({ok: true})
    request.onerror = () => reject(request.error)
  })
}

export default productRepository
