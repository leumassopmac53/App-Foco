const NAME = 'Foco'
const VERSION = 1

export default function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(NAME, VERSION)

    request.onupgradeneeded = (event) => {
      const database = event.target.result

      database.createObjectStore('tasks', {
        keyPath: 'id'
      })

      database.createObjectStore('products', {
        keyPath: 'id'
      })

      database.createObjectStore('pointAccounts', {
        keyPath: 'id'
      })
    }

    request.onsuccess = () => {
      resolve(request.result)
    }

    request.onerror = () => {
      reject(request.error)
    }
  })
}