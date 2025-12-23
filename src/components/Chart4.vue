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
    text: '全国便利店销售额',
    textStyle: { color: '#FFF', fontSize: 14 },
    left: 'center',
    top: 10,
  },
  tooltip: {
    trigger: 'item',
    formatter: '{a} <br/>{b} : {c} ({d}%)',
  },
  series: [
    {
      name: '销售额',
      type: 'pie',
      radius: [20, 100],
      center: ['50%', '55%'],
      roseType: 'radius',
      itemStyle: {
        borderRadius: 5,
      },
      label: { color: '#FFF' },
      data: [
        { value: 1181, name: '2015年' },
        { value: 1543, name: '2016年' },
        { value: 1905, name: '2017年' },
        { value: 2264, name: '2018年' },
        { value: 2556, name: '2019年' },
        { value: 2716, name: '2020年' },
        { value: 3050, name: '2021年' },
      ],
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
