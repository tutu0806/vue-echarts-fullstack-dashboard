const express = require('express');
const csv = require('csv-parser');
const fs = require('fs');

const app = express();
const port = 5354;

app.use(express.static('public'));

app.use((req,res,next) =>{
    res.header('Access-Control-Allow-Origin','*');
    next();
});

app.get('/data',(req,res)=>{
    try{
        const results = [];
        fs.createReadStream('./data/data.csv').pipe(csv())
        .on('data',(data)=>results.push(data))
        .on('end',()=>{
            res.json(results);
        });
    }catch(err){
        console.error('CSV文件处理错误：',err);
        res.status(500).send('服务器处理错误');
    }
});

app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);
});