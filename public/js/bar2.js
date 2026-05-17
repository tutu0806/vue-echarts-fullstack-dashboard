document.addEventListener('DOMContentLoaded',function(){
    // 基于准备好的dom，初始化echarts实例
    const barchart2 = echarts.init(document.getElementById('barchart2'));

    fetch('http://localhost:5354/data').then(response => response.json()).then(data =>{
        const categories = data.map(item => item.Category);
        const values = data.map(item => parseInt(item.Value));

        // 指定图表的配置项和数据
        const option = {
            title: {
                text: '商品销售情况统计图',
                subtext:'各类商品横向对比',
                left:'center',
                textStyle:{
                    color:'#ffffff'
                },
                subtextStyle:{
                    color:'#ffffff'
                }
            },
            tooltip: {
                trigger:'axis',
                axisPointer:{
                    type:'shadow'
                }
            },
            legend: {
                data: ['销量'],
                left:'left',
                textStyle:{
                    color:'#ffffff'
                }
            },
            grid:{
                left:'10%',
                right:'5%',
                containLabel:true
            },
        xAxis: {
            type:'value',
            data: categories,
            axisLabel:{
                color:'#ffffff',
                formatter:'{value}件'
            }
        },
        yAxis: {
            type:'category',
            data: categories,
            axisLabel:{
                color:'#ffffff'
            },
            inverse:true
        },
        series: [
        {
            name: '销量',
            type: 'bar',
            data: values,
            label:{
                show:true,
                position:'right',
                formatter:'{c}件'
            },
            itemStyle:{
                color: new echarts.graphic.LinearGradient(
                    1,0,0,0,
                    [
                        {offset:0,color:'#36cfc9'},
                        {offset:1,color:'#096dd9'}
                    ]
                )
            },
            emphasis:{
                itemStyle:{
                    showBlur:10,
                    shadowColor:'rgba(0,0,0,0.5)'
                }
            }
        }]
    };

    // 使用刚指定的配置项和数据显示图表。
    barchart2.setOption(option);
    });
});