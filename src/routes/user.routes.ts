import { Router } from 'express'
import { db } from '../database/db'

const userRoutes = Router()

userRoutes.get('/users', (req, res) => {
  db.all('SELECT * FROM users', (err, rows) => {
    if (err) {
      res.status(400).json({ error: err.message })
      return
    }
    res.json(rows)
  })
})

userRoutes.post('/users', (req, res) => {
  const { name, email } = req.body

  db.run(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [name, email],
    function (err) {
      if (err) {
        res.status(400).json({ error: err.message })
        return
      }
      res.json({ id: this.lastID })
    }
  )
})

export default userRoutes
