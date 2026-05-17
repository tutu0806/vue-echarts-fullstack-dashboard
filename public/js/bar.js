document.addEventListener('DOMContentLoaded',function(){
    // 基于准备好的dom，初始化echarts实例
    const barchart = echarts.init(document.getElementById('barchart'));

    fetch('http://localhost:5354/data').then(response => response.json()).then(data =>{
        const categories = data.map(item => item.Category);
        const values = data.map(item => parseInt(item.Value));

        // 指定图表的配置项和数据
        const option = {
            title: {
                text: '商品销售情况统计图',
                subtext:'各类商品销售情况',
                left:'center',
                textStyle:{
                    color:'#ffffff'
                },
                subtextStyle:{
                    color:'#ffffff'
                }
            },
            tooltip: {},
            legend: {
                data: ['销量'],
                left:'left',
                textStyle:{
                    color:'#ffffff'
                }
        },
        xAxis: {
            data: categories,
            axisLabel:{
                color:'#ffffff'
            }
        },
        yAxis: {
            axisLabel:{
                color:'#ffffff'
            }
        },
        series: [
        {
            name: '销量',
            type: 'bar',
            data: values
        }]
    };

    // 使用刚指定的配置项和数据显示图表。
    barchart.setOption(option);
    });
});