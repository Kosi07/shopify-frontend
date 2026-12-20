import express from 'express'

const app = express()

app.get('/', (req, res)=>{
    res.send('I f*cking saw ur GET request u mf!!')
})

app.listen(5001, ()=>console.log('server started'))