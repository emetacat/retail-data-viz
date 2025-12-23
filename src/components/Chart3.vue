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
    text: '中国茶叶行业市场规模',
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
    data: ['2017', '2018', '2019', '2020', '2021', '2022', '2023'],
    axisLabel: { color: '#FFF' },
    axisLine: { lineStyle: { color: '#FFF' } },
  },
  series: [
    {
      type: 'bar',
      data: [1946.6, 2157.4, 2396, 2626.6, 2910.3, 3210, 3511.8],
      itemStyle: { color: '#51AEE0' }, // 蓝色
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
