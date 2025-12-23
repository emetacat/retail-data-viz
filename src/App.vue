<template>
  <div class="app-container">
    <header>
      <h1 class="main-title">零售行业数据可视化</h1>
    </header>

    <main class="dashboard">
      <!-- 上半部分：2个图表 -->
      <div class="row top-row">
        <div class="chart-cell">
          <Chart1 />
        </div>
        <div class="chart-cell">
          <Chart2 />
        </div>
      </div>

      <!-- 下半部分：3个图表 -->
      <div class="row bottom-row">
        <div class="chart-cell">
          <Chart3 />
        </div>
        <div class="chart-cell">
          <Chart4 />
        </div>
        <div class="chart-cell">
          <Chart5 />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import Chart1 from './components/Chart1.vue'
import Chart2 from './components/Chart2.vue'
import Chart3 from './components/Chart3.vue'
import Chart4 from './components/Chart4.vue'
import Chart5 from './components/Chart5.vue'
</script>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: 20px;
  box-sizing: border-box;
}

header {
  margin-bottom: 20px;
}

.main-title {
  text-align: center;
  font-size: 2rem;
  font-weight: bold;
  margin: 0;
  text-shadow: 0 0 10px rgba(81, 174, 224, 0.5);
  background: linear-gradient(to bottom, #ffffff, #8ec5fc);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.dashboard {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.row {
  display: grid;
  gap: 20px;
}

/* 上面2个图：grid-cols-2 */
.top-row {
  grid-template-columns: repeat(2, 1fr);
  height: 45vh; /* 占据视口高度的约45% */
  min-height: 300px;
}

/* 下面3个图：grid-cols-3 */
.bottom-row {
  grid-template-columns: repeat(3, 1fr);
  height: 45vh;
  min-height: 300px;
}

.chart-cell {
  overflow: hidden; /* 防止内容溢出 */
}

/* 响应式：小于1024px时，全部变为单列或双列，这里简化为单列堆叠 */
@media (max-width: 1024px) {
  .app-container {
    height: auto;
  }

  .top-row,
  .bottom-row {
    grid-template-columns: 1fr;
    height: auto;
  }

  .chart-cell {
    height: 350px;
  }
}
</style>
