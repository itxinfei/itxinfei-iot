<template>
  <div ref="el" :class="className" :style="{ height: height, width: width }" />
</template>

<script setup lang="ts">
/**
 * LineChart（Vue 3 script setup）
 * echarts 实例：this.chart → ref；this.$el → 模板 ref；beforeDestroy → onBeforeUnmount
 */
import { ref, onMounted, onBeforeUnmount, nextTick, type PropType } from 'vue'
import echarts, { EChartOption } from 'echarts'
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
const nameList = ref<string[]>([])

useChartResize(chart)

onMounted(() => {
  setTimeout(() => {
    nextTick(() => {
      initChart()
    })
  }, 10)
})

onBeforeUnmount(() => {
  if (!chart.value) {
    return
  }
  chart.value.dispose()
  chart.value = null
})

function chartsDataes() {
  const colorList = ['rgba(255,87,87,1)', 'rgba(85,203,255,1)', 'rgba(86,133,255,1)', 'rgba(87,206,158,1)', 'rgba(255,152,64,1)', 'rgba(255,87,87,1)', 'rgba(85,203,255,1)']
  const shadowColorList = ['rgba(255,87,87,0.4)', 'rgba(85,203,255,0.4)', 'rgba(86,133,255,0.4)', 'rgba(87,206,158,0.4)', 'rgba(255,152,64,0.4)', 'rgba(255,87,87,0.4)', 'rgba(85,203,255,0.4)']
  const seriesData = {
    showSymbol: false,
    itemStyle: {
      color: '#00FF5A'
    },
    lineStyle: {
      color: '#FF005A',
      width: 3,
      shadowColor: 'rgba(0,0,0,0.3)',
      shadowBlur: 10,
      shadowOffsetY: 10
    },
    smooth: true,
    type: 'line',
    animationDuration: 2800,
    animationEasing: 'cubicInOut'
  }
  let setSerise = null
  setSerise = props.chartData.series.map((val: any) => {
    return Object.assign(val, seriesData)
  })
  setSerise = setSerise.map((element: any, index: number) => {
    element.itemStyle = { color: colorList[index] }
    element.lineStyle = {
      color: colorList[index],
      width: 4,
      shadowColor: shadowColorList[index],
      shadowBlur: 10,
      shadowOffsetY: 10
    }
    return element
  })
  props.chartData.series = setSerise
  nameList.value = Array.isArray(props.chartData.series)
    ? props.chartData.series.map((item: any) => item.name)
    : []
}

function initChart() {
  if (!el.value) {
    return
  }
  chart.value = echarts.init(el.value, 'macarons')
  chartsDataes()
  setOptions(props.chartData)
}

function setOptions(chartData: any) {
  if (chart.value) {
    chart.value.setOption({
      xAxis: {
        type: 'category',
        data: chartData.xdata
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
        data: nameList.value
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
      series: chartData.series
    } as EChartOption<EChartOption.SeriesLine>)
  }
}
</script>
