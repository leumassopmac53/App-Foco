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
      const database = request.result
      const transaction = database.transaction('pointAccounts', 'readwrite')
      const store = transaction.objectStore('pointAccounts')
      const accountRequest = store.get('main')

      accountRequest.onsuccess = () => {
        if (!accountRequest.result) {
          store.add({
            id: 'main',
            balance: 0,
            maxBalance: 1000,
            minBalance: 0,
            maxDebit: 50,
            maxCredit: 50
          })
        }
      }

      transaction.oncomplete = () => resolve(database)
      transaction.onerror = () => reject(transaction.error)
      transaction.onabort = () => reject(transaction.error)
    }

    request.onerror = () => {
      reject(request.error)
    }
  })
}