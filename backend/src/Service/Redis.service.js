import dotenv from 'dotenv'
dotenv.config()
import Redis from 'ioredis'
const redisClient=new Redis({
    host:process.env.REDIS_HOST,
    port:process.env.REDIS_PORT,
    password:process.env.REDIS_PASSWORD,
    username:process.env.REDIS_USERNAME,
})

redisClient.on('error',(err)=>{
    console.log('Redis Client Error:',err.message)
})

redisClient.on('connect',()=>{
    console.log('Redis Client Connected')
})

export default redisClient






