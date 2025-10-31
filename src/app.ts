import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import 'dotenv/config' //
import authRoutes from './routes/authRoutes'
import userRoutes from './routes/userRoutes'
const app = express()
app.use(express.json())

//routes
app.use('/auth', authRoutes)
app.use('/users', userRoutes)

//autenticación
//usuario

export default app
