<template>
  <div ref="el" :class="className" :style="{ height: height, width: width }" />
</template>

<script setup lang="ts">
/**
 * PieChart（Vue 3 script setup）
 * @Watch('data') → watch；beforeDestroy → onBeforeUnmount
 */
import { ref, watch, onBeforeUnmount, nextTick, type PropType } from 'vue'
import echarts, { EChartOption } from 'echarts'
import { useChartResize } from './mixins/resize'

const props = defineProps({
  data: {
    type: Array as PropType<any[]>,
    default: () => []
  },
  className: { type: String, default: 'chart' },
  width: { type: String, default: '100%' },
  height: { type: String, default: '320px' }
})

const el = ref<HTMLDivElement>()
const chart = ref<echarts.ECharts | null>(null)

useChartResize(chart)

watch(
  () => props.data,
  (val) => {
    if (val.length > 0) {
      nextTick(() => {
        initChart()
      })
    }
  }
)

function dataChange() {
  return props.data.map((key: any) => key.name)
}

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
  chart.value.setOption({
    tooltip: {
      show: false,
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      right: '20',
      top: '25',
      itemWidth: 6,
      itemGap: 20,
      data: dataChange(),
      icon: 'circle'
    },
    series: [
      {
        name: '',
        type: 'pie',
        radius: [16, 40],
        center: ['39%', '50%'],
        roseType: 'radius',
        label: {
          formatter: '{b} \n {d}%',
          show: false
        },
        emphasis: {
          label: {
            show: true
          }
        },
        data: props.data,
        itemStyle: {
          emphasis: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.3)'
          },
          normal: {
            color: function (params: any) {
              // 自定义颜色
              const colorList = ['#5584FF', '#9EAEC5', '#FF5757', '#FF8C00', '#FF0000', '#FE8463']
              return colorList[params.dataIndex]
            }
          }
        },
        animationEasing: 'cubicInOut',
        animationDuration: 2600
      }
    ]
  } as EChartOption<EChartOption.SeriesPie>)
}
</script>

<style lang="scss" scoped>
.pieChart {
  position: absolute;
  left: 60px;
  top: 210px;
  z-index: 99;
  width: 320px;
  height: 135px;
  opacity: 0.92;
  background: #ffffff;
  border-radius: 6px;
  box-shadow: 0px 2px 12px 0px rgba(0, 0, 0, 0.1);
}
</style>
