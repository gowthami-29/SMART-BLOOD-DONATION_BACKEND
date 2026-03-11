require('dotenv').config({path:'./.env'})
const express =require('express')
const cors =require("cors")
const authRoutes=require("./src/routes/auth.routes")
const profileRoutes=require("./src/routes/profile.routes")
const requestRoutes =require("./src/routes/request.routes")
const donorRoutes=require("./src/routes/donor.routes")
const donationRoutes=require("./src/routes/donation.routes")
const dbHealthCheck = require('./src/utils/dbHealthCheck')
const app=express()
const PORT=process.env.PORT || 6000
app.use(express.json())
app.use(cors())
app.use("/api",authRoutes)
app.use("/api",profileRoutes)
app.use("/api",requestRoutes)
app.use("/api",donorRoutes)
app.use("/api",donationRoutes)

app.listen(PORT,async()=>{
    try {
        await dbHealthCheck();
        console.log(`server is running ${PORT}`)
    } catch (error) {
        console.log("error occcured while statring the server")
    }
})