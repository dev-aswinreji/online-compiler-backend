
import express from 'express'
import cors from "cors";
import router from "./routes/executeRoute.js"

const app = express()

app.use(cors());

app.use(express.json())
console.log('runnign')
app.use('/api',router)

const PORT = process.env.PORT ?? 3001
app.listen(PORT,()=>{
  console.log(`Server is running http://localhost:${PORT}`)
})


