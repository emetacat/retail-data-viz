import { onMounted, onUnmounted, shallowRef } from 'vue'
import * as echarts from 'echarts'

export function useChart(chartRef, option) {
  // 使用 shallowRef 优化性能，ECharts 实例不需要深度响应式
  const chartInstance = shallowRef(null)

  const initChart = () => {
    if (chartRef.value) {
      chartInstance.value = echarts.init(chartRef.value)
      chartInstance.value.setOption(option)
    }
  }

  const resizeChart = () => {
    chartInstance.value && chartInstance.value.resize()
  }

  onMounted(() => {
    initChart()
    window.addEventListener('resize', resizeChart)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', resizeChart)
    chartInstance.value && chartInstance.value.dispose()
  })

  return {
    chartInstance,
  }
}
