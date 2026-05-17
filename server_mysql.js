/*导入三个包*/
const express = require('express');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app= express();
const port =5354;

//数据库连接池配置
const pool=mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});



/*启用CORS*/
app.use((req,res,next)=>{
    res.header('Access-Control-Allow-Origin','*');  /*请求头*/
    next();             
});


/*托管操作:动态管理的操作*/
app.use(express.static('public'));

//数据库查询端点
app.get('/data',async(req,res)=>{
    try{
        //从连接池获取连接
        const connection =await pool.getConnection();
        //执行查询
        const [rows]=await connection.query('SELECT category ,value FROM chart_data');
        connection.release();

        const results=rows.map(item => ({
            Category:item.category,
            Value:Number(item.value)
        }));

        res.json(results);
                
    }catch(err){
        console.error('数据库错误：',err);
        res.status(500).json({error:'数据库查询失败'});
    };
                                                       
});

/*侦听函数*/
app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);       /*模板字符串*/
});