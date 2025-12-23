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
    text: '2022年美食/商超便利/烟酒茶叶门店数量变化',
    textStyle: { color: '#FFF', fontSize: 14 },
    left: 'center',
    top: 5,
  },
  tooltip: { trigger: 'axis' },
  legend: {
    data: ['烟酒茶叶', '商超便利', '美食'],
    textStyle: { color: '#FFF', fontSize: 12 },
    top: 35,
    left: 'center',
  },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true, top: 70 },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: [
      '1月',
      '2月',
      '3月',
      '4月',
      '5月',
      '6月',
      '7月',
      '8月',
      '9月',
      '10月',
      '11月',
      '12月',
    ],
    axisLabel: { color: '#FFF' },
    axisLine: { lineStyle: { color: '#FFF' } },
  },
  yAxis: {
    type: 'value',
    axisLabel: { color: '#FFF' },
    axisLine: { lineStyle: { color: '#FFF' } },
    splitLine: { show: false },
  },
  series: [
    {
      name: '烟酒茶叶',
      type: 'line',
      data: [55, 59, 60, 65, 72, 68, 76, 90, 95, 100, 110, 130],
      markPoint: { data: [{ type: 'max', name: '最大值' }] },
      smooth: true,
    },
    {
      name: '商超便利',
      type: 'line',
      data: [116, 160, 143, 165, 172, 168, 376, 420, 635, 720, 680, 750],
      label: { show: true, position: 'top', color: '#fff', fontSize: 12 },
      smooth: true,
    },
    {
      name: '美食',
      type: 'line',
      data: [834, 760, 943, 865, 872, 968, 976, 920, 935, 960, 980, 950],
      markPoint: { data: [{ type: 'min', name: '最小值' }] },
      smooth: true,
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
