import Dexie from 'dexie'

export const db = new Dexie('RoozchinoDB')

db.version(1).stores({
  tasks: 'id, status, dueDate, createdAt, updatedAt',
})
