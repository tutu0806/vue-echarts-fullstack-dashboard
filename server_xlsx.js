/*导入三个包*/
const express = require('express');
const xlsx = require('xlsx');
const fs = require('fs');
const path=require('path')

const app = express();
const port = 5354;

/*托管操作:动态管理的操作*/
app.use(express.static('public'));

/*启用CORS*/
app.use((req,res,next)=>{
    res.header('Access-Control-Allow-Origin','*');  /*请求头*/
    next();             
});

app.get('/data',(req,res)=>{
    try{
        const workbook=xlsx.readFile('./data/data.xlsx')
        const sheetName=workbook.SheetNames[0];
        const worksheet =workbook.Sheets[sheetName];

        const data =xlsx.utils.sheet_to_json(worksheet,{
            raw:false,   //保持原始的数据格式
            header:1,   //使用第一行作为表头
            defval:''   //空的单元格默认值
        });
        const [headers,...rows]=data;
        const results=rows.map(row=>{
            return headers.reduce((obj,header,index)=>{
                obj[header]=row[index] || null;
                return obj;
            },{})
        });
        res.json(results)
        
    }catch(err){
        console.error('Excel处理错误：',err);
        res.status(500).send('服务器处理错误');
    };
                                                       
});

/*侦听函数*/
app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);       /*模板字符串*/
});