document.addEventListener('DOMContentLoaded',function(){
    // 基于准备好的dom，初始化echarts实例
    const piechart2 = echarts.init(document.getElementById('piechart2'));

    fetch('http://localhost:5354/data').then(response => response.json()).then(data =>{
        const pieData = data.map(item =>({
            name: item.Category,
            value: parseInt(item.Value)
        }));

        // 指定图表的配置项和数据
        const option = {
            title: {
                text: '商品销售情况统计图',
                subtext:'各类商品销售占比情况',
                left:'center',
                textStyle:{
                    color:'#ffffff'
                },
                subtextStyle:{
                    color:'#ffffff'
                }
            },
            tooltip: {
                trigger: 'item',
                formatter: '{a}<br />{b}: {c} ({d}%)'
            },
            legend: {
                orient:'vertical',
                data: pieData.map(item => item.name),
                left:'left',
                textStyle:{
                    color:'#ffffff'
                }
        },
        series: [
        {
            name: '销售占比',
            type: 'pie',
            radius: ['35%', '55%'],
            center : ['50%','60%'],
            data: pieData,
            label:{
                show:true,
                formatter:'{b}:{d}%'
            }
        }]
    };

    // 使用刚指定的配置项和数据显示图表。
    piechart2.setOption(option);
    });
});