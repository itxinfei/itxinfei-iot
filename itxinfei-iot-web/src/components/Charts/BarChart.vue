<template>
  <div ref="el" :class="className" :style="{ height: height, width: width }" />
</template>

<script setup lang="ts">
/**
 * BarChart（Vue 3 script setup）
 * @Watch('chartData') → watch；旧 prop 声明 Array<any> 但实际传对象（top10Data），类型放宽保零业务改动
 */
import { ref, onMounted, onBeforeUnmount, watch, nextTick, type PropType } from 'vue'
import echarts, { EChartOption } from 'echarts'
import { useChartResize } from './mixins/resize'

const props = defineProps({
  chartData: {
    type: Object as PropType<any>,
    default: () => ({})
  },
  className: { type: String, default: 'chart' },
  width: { type: String, default: '100%' },
  height: { type: String, default: '300px' }
})

const el = ref<HTMLDivElement>()
const chart = ref<echarts.ECharts | null>(null)

useChartResize(chart)

const animationDuration = 6000

onMounted(() => {
  nextTick(() => {
    initChart()
  })
})

watch(
  () => props.chartData,
  () => {
    nextTick(() => {
      initChart()
    })
  }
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
  const data = props.chartData
  chart.value = echarts.init(el.value, 'macarons')
  chart.value.setOption({
    tooltip: {
      formatter: (param: any) => {
        param = param[0]
        return ` ${param['name']}<br/> <span style="color:#ff5757;">●</span> ${(data as any).nameList[(param as any).dataIndex]} : ${(param as any).value}`
      },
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
    grid: {
      left: 10,
      right: 30,
      bottom: 20,
      top: 20,
      containLabel: true
    },
    xAxis: [
      {
        type: 'value',
        axisTick: {
          alignWithLabel: true
        },
        splitLine: {
          lineStyle: {
            type: 'dashed'
          },
          show: true
        }
      }
    ],
    yAxis: [
      {
        type: 'category',
        data: (props.chartData as any).YData,
        lineStyle: {
          type: 'dashed'
        }
      }
    ],
    series: [
      {
        name: '',
        type: 'bar',
        barCategoryGap: '8',
        barWidth: '35%',
        itemStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(
              1,
              0,
              0,
              0,
              [
                { offset: 0, color: '#FF5555' },
                { offset: 1, color: '#FF7E62' }
              ]
            )
          }
        },
        data: (props.chartData as any).XData,
        animationDuration
      }
    ]
  } as EChartOption<EChartOption.SeriesBar>)
}
</script>
