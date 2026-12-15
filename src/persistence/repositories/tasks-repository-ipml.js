import Repository from '#repository'
import openDataBase from '../openDataBase.js'

const taskRepository = new Repository()

taskRepository.setPointAccount = async (balance) => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('pointAccounts', 'readwrite')
  const store = transaction.objectStore('pointAccounts')

  const account = await new Promise((resolve, reject) => {
    const request = store.get('main')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })

  if (!account) throw new Error('Point account not found')

  store.put({...balance, id: 'main'})
}

taskRepository.getPointAccount = async () => {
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

taskRepository.add = async (task) => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('tasks', 'readwrite')
  const store = transaction.objectStore('tasks')

  return new Promise((resolve, reject)=>{
    const request = store.add(task)
    
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

taskRepository.findAll = async () => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('tasks', 'readonly')
  const store = transaction.objectStore('tasks')

  return new Promise((resolve, reject) => {
    const request = store.getAll()
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

taskRepository.findById = async (id) => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('tasks', 'readonly')
  const store = transaction.objectStore('tasks')

  return new Promise((resolve, reject) => {
    const request = store.get(id)
    request.onsuccess = () => resolve({ok: true, content: request.result})
    request.onerror = () => reject(request.error)
  })
}

taskRepository.save = async (task) => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('tasks', 'readwrite')
  const store = transaction.objectStore('tasks')

  return new Promise((resolve, reject) => {
    const request = store.put(task)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

taskRepository.delete = async (id) => {
  const db = await openDataBase('Foco30')
  const transaction = db.transaction('tasks', 'readwrite')
  const store = transaction.objectStore('tasks')

  return new Promise((resolve, reject) => {
    const request = store.delete(id)
    request.onsuccess = () => resolve({ok: true})
    request.onerror = () => reject({ok: false, message: request.error})
  })
}

export default taskRepository