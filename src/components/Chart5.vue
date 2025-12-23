<template>
  <div class="chart-wrapper">
    <div ref="chartDom" class="chart-content"></div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useChart } from '../composables/useChart'

const chartDom = ref(null)

const option = {
  title: {
    text: '全国便利店数量TOP10分布',
    textStyle: { color: '#FFF', fontSize: 14 },
    left: 'center',
    top: 10,
  },
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true, top: 40 },
  xAxis: {
    type: 'value',
    axisLabel: { color: '#FFF' },
    axisLine: { lineStyle: { color: '#FFF' } },
    splitLine: { show: false },
  },
  yAxis: {
    type: 'category',
    inverse: true, // 反转坐标轴，让第一项（广东）显示在最上面
    data: [
      '广东',
      '山东',
      '江苏',
      '河南',
      '四川',
      '浙江',
      '湖南',
      '湖北',
      '福建',
      '江西',
    ],
    axisLabel: { color: '#FFF' },
    axisLine: { lineStyle: { color: '#FFF' } },
  },
  series: [
    {
      type: 'bar',
      data: [16, 10, 9, 8, 7, 7, 6, 5, 5, 4],
      itemStyle: { color: '#8DD35F' }, // 绿色
      showBackground: true,
      backgroundStyle: { color: 'rgba(180, 180, 180, 0.2)' },
    },
  ],
}

useChart(chartDom, option)
</script>

<style scoped>
.chart-wrapper {
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 10px;
  box-sizing: border-box;
}
.chart-content {
  width: 100%;
  height: 100%;
}
</style>
