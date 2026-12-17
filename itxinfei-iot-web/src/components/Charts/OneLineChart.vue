<template>
  <div ref="el" :class="className" :style="{ height: height, width: width }" />
</template>

<script setup lang="ts">
/**
 * OneLineChart（Vue 3 script setup）
 */
import { ref, onMounted, onBeforeUnmount, watch, nextTick, type PropType } from 'vue'
import echarts from 'echarts'
import { useChartResize } from './mixins/resize'

const props = defineProps({
  chartData: {
    type: Object as PropType<any>,
    required: true
  },
  className: { type: String, default: 'chart' },
  width: { type: String, default: '100%' },
  height: { type: String, default: '340px' }
})

const el = ref<HTMLDivElement>()
const chart = ref<echarts.ECharts | null>(null)

useChartResize(chart)

onMounted(() => {
  setTimeout(() => {
    nextTick(() => {
      initChart()
    })
  }, 500)
})

watch(
  () => props.chartData,
  (value) => {
    setOptions(value)
  },
  { deep: true }
)

onBeforeUnmount(() => {
  if (!chart.value) {
    return
  }
  chart.value.dispose()
  chart.value = null
})

function initChart() {
  if (!el.value) {
    return
  }
  chart.value = echarts.init(el.value, 'macarons')
  setOptions(props.chartData)
}

function setOptions(chartData: any) {
  if (chart.value) {
    chart.value.setOption({
      xAxis: {
        type: 'category',
        data: chartData['xdata']
      },
      yAxis: {
        splitLine: {
          lineStyle: {
            type: 'dashed'
          },
          show: true
        }
      },
      grid: {
        left: 10,
        right: 10,
        bottom: 30,
        top: 20,
        containLabel: true
      },
      legend: {
        bottom: 0,
        itemWidth: 6,
        itemGap: 20,
        icon: 'circle',
        data: ['异常趋势']
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          lineStyle: {
            width: 0
          }
        },
        backgroundColor: 'rgb(255, 255, 255, 0.8)',
        shadowColor: 'rgb(0, 0, 0, 0.8)',
        shadowBlur: 10,
        padding: 10,
        textStyle: {
          color: '#666'
        },
        extraCssText: 'box-shadow: 0 0 10px rgba(150, 150, 150, 0.4)'
      },
      series: [
        {
          name: '异常趋势',
          showSymbol: false,
          itemStyle: {
            color: '#FF005A'
          },
          lineStyle: {
            color: '#FF005A',
            width: 3,
            shadowColor: 'rgba(222,115,127,0.5)',
            shadowBlur: 10,
            shadowOffsetX: 10,
            shadowOffsetY: 10
          },
          areaStyle: {
            normal: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(222,115,127,0.23)' },
                { offset: 0.5, color: 'rgba(255,255,255,0.23)' }
              ])
            }
          },
          smooth: true,
          type: 'line',
          data: chartData['series'],
          animationDuration: 2800,
          animationEasing: 'cubicInOut'
        }
      ]
    } as any)
  }
}
</script>
