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
    text: '全国美食类门店数量TOP10地区',
    textStyle: { color: '#FFF', fontSize: 14 },
    left: 'center',
    top: 10,
  },
  tooltip: { trigger: 'axis' },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true, top: 40 },
  xAxis: {
    type: 'category',
    data: [
      '广东',
      '江苏',
      '山东',
      '浙江',
      '河南',
      '四川',
      '河北',
      '安徽',
      '辽宁',
      '湖北',
    ],
    axisLabel: { color: '#FFF', interval: 0, rotate: 30 },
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
      type: 'bar',
      data: [99, 77, 69, 59, 58, 56, 41, 38, 37, 36],
      itemStyle: { color: '#FF7F50' }, // 橙色
      markPoint: {
        data: [{ type: 'min', name: '最小值' }],
      },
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
