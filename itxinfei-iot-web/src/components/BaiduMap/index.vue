<template>
  <div class="baidu-map">
    <baidu-map
      ref="mapRef"
      class="map"
      :center="center"
      :zoom="zoom"
      :scroll-wheel-zoom="true"
      @zoomend="syncCenterAndZoom"
      @moveend="syncCenterAndZoom"
    >
      <bm-marker
        v-for="(item, index) in pointArr"
        :key="index"
        :position="{ lat: item.lng, lng: item.lat }"
        :icon="getIcon(item)"
        @mouseover="infoWindowOpen(item)"
        @mouseout="infoWindowClose(item)"
        @click="bmMarkerClick"
        style="position:relative"
      >
        <bm-info-window :show="item.st" @close="infoWindowClose" style="width:250px" class="infoBox" @open="infoWindowOpen">
          <p><span class="tit">设备编号：</span> <span>{{ item.deviceId }}</span></p>
          <p><span class="tit">设备状态：</span><span>{{ item.online ? '在线' : '离线' }}</span></p>
          <p class="list"><span class="tit">报警指标：</span>
            <ul><li v-for="(it, ind) in item.quotaList" :key="ind">{{ it.quotaName }} {{ it.value }} {{ it.unit }}</li></ul>
          </p>
        </bm-info-window>
      </bm-marker>
    </baidu-map>
  </div>
</template>

<script setup lang="ts">
/**
 * BaiduMap（Vue 3 script setup）
 * vue-baidu-map(Vue2) → vue-baidu-map-3x（Vue3 fork，模板标签与 props 兼容）
 * require('../../assets/img/map.png')（webpack）→ Vite import 静态资源
 * Vue.use(Baidu, {ak}) → main.ts 全局 app.use，已在入口注册
 */
import { ref, watch, type PropType } from 'vue'
import mapIcon from '@/assets/img/map.png'
import mapBlueIcon from '@/assets/img/mapBlue.png'
import mapGrayIcon from '@/assets/img/mapGray.png'

// 图标素材（webpack require → ESM import）
const iconMap = { mapIcon, mapBlueIcon, mapGrayIcon }

const props = defineProps<{
  data?: any[]
}>()

const emit = defineEmits<{
  (e: 'bmMarkerCallback', data: object): void
}>()

const center = { lng: 116.400244, lat: 39.92556 }
const zoom = 7
const pointArr = ref<any[]>([])

watch(
  () => props.data,
  () => {
    addPoints()
  }
)

function infoWindowClose(item: any) {
  item.st = false
}

function infoWindowOpen(item: any) {
  item.st = true
}

function addPoints() {
  const points: any[] = []
  props.data?.forEach((res: any) => {
    res.level = 0
    res['quotaList'].forEach((val: any) => {
      if (val.level > 0) {
        res.level = 1
      }
    })
    points.push({ ...res, lng: res.location.split(',')[0], lat: res.location.split(',')[1], st: false })
  })
  pointArr.value = [...points]
}

function syncCenterAndZoom(e: any) {
  // console.log(e.target.getZoom())
  // console.log(e.target.getCenter())
}

function getIcon(item: any) {
  return {
    url: item.level == 1 ? iconMap.mapIcon : item.online ? iconMap.mapBlueIcon : iconMap.mapGrayIcon,
    size: { width: 26, height: 30 }
  }
}

function bmMarkerClick(e: object) {
  emit('bmMarkerCallback', e)
}
</script>

<style lang="scss">
/* 消息内容 */
.BMap_bubble_content {
  background-color: white;
}

/* 隐藏边角 */
.BMap_top, .BMap_bottom, .BMap_center, .BMap_pop div:nth-child(1) div {
  display: none;
}

.BMap_pop div:nth-child(3), .BMap_pop div:nth-child(4), .BMap_pop div:nth-child(5), .BMap_pop div:nth-child(7), .BMap_pop div:nth-child(8) {
  display: none;
}

.BMap_pop div:nth-child(9) {
  top: 42px !important;
  overflow: inherit !important;
}

.BMap_pop div:nth-child(9) img {
  display: none !important;
}

.BMap_pop img {
  top: 43px !important;
  left: 215px !important;
  z-index: -99 !important;
}

.BMap_shadow div img {
  display: none !important;
}

.infoBox {
  position: absolute;
  background: #fff;
  padding: 10px 14px;
  border-radius: 3px;
  font-size: 14px;
  line-height: 25px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
  color: #666;

  p, ul, li {
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .tit {
    display: inline-block;
    color: #999;
    width: 72px !important;
  }

  .list {
    display: flex;
  }

  &::before {
    position: absolute;
    content: '';
    bottom: -4px;
    left: 36%;
    width: 10px;
    height: 10px;
    transform: rotateZ(45deg);
    border-radius: 3px;
    background: #fff;
    border: solid 1px #fff;
  }
}
</style>

<style lang="scss" scoped>
.baidu-map {
  width: 100%;
  height: 100%;

  .map {
    width: 100%;
    height: 100%;
  }
}
</style>
