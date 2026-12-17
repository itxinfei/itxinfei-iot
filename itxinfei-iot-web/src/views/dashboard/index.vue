<template>
  <div class="dashboard-container" @click.stop="() => boardShow ? (boardShow = false) : null">
    <div class="mapCont">
      <div class="title">设备分布</div>
      <div class="map">
        <BaiduMap :data="mapData" @bmMarkerCallback="bmMarkerCallback" />
      </div>
      <totleCont :data="monitor" />
      <PieChart :data="statusCollectData" />
    </div>
    <div class="content">
      <div :class="{ listCont: true, wtA: true, bigWit: !boardSystemBoard.some((it: any) => it.id == 3) }" v-if="boardSystemBoard.some((it: any) => it.id == 2)">
        <div>
          <span class="closeBox iconfont icon-shanchu1" @click="delBoardHandle(2)" />
          <div class="title"><span>异常设备(今天)</span><span class="mon" @click="() => $router.push('/alarmLog/list')">更多></span></div>
          <div class="table">
            <div class="head">
              <span style="width:200px; flex:none">报警时间</span>
              <span>报警名称</span>
              <span style="width:120px; flex:none">等级</span>
              <span>报警设备</span>
              <span style="width:80px; flex:none">数据</span>
            </div>
            <div class="conttent" style="height: 200px;overflow: scroll;">
              <div class="trLine" v-for="(it: any) in tableData" :key="it.name">
                <span style="width:200px; flex:none">{{ it.time }}</span>
                <span>{{ it.alarmName }}</span>
                <span v-if="it.level == 2" style="width:120px; flex:none"><i>严重</i></span>
                <span v-if="it.level == 1" style="width:120px; flex:none"><i class="pub">一般</i></span>
                <span>{{ it.deviceId }}</span>
                <span style="width:80px; flex:none">{{ it.online ? `${it.value}${it.unit}` : '离线' }}</span>
              </div>
              <div v-if="tableData.length == 0" style="line-height: 200px;text-align: center;color: #999;">暂无异常设备报警！</div>
            </div>
          </div>
        </div>
      </div>
      <div :class="{ listCont: true, wtB: true, bigWit: !boardSystemBoard.some((it: any) => it.id == 2) }" v-if="boardSystemBoard.some((it: any) => it.id == 3)">
        <span class="closeBox iconfont icon-shanchu1" @click="delBoardHandle(3)" />
        <div class="title">
          <span>异常趋势（单位：个）</span>
          <ChartsFilter @timeCallback="timeCallback" mark="trend" @typeCallback="typeCallback" :isTypeSelectShow="false" />
        </div>
        <div class="cont">
          <one-line-chart :chart-data="trendChartDatas" :key="chartRest" width="100%" height="250px" />
        </div>
      </div>
      <div :class="{ listCont: true, bigWit: unSystemBoardList.length == 0 }" v-if="boardSystemBoard.some((it: any) => it.id == 4)">
        <span class="closeBox iconfont icon-shanchu1" @click="delBoardHandle(4)" />
        <div class="title">
          <span>异常数量Top10(单位：个）</span>
          <ChartsFilter @timeCallback="timeCallback" mark="top" @typeCallback="typeCallback" :isTypeSelectShow="false" />
        </div>
        <div class="cont">
          <bar-chart :key="restTop" :chartData="top10Data" width="100%" height="270px" />
        </div>
      </div>
      <div v-for="(item, ind) in unSystemBoardList" :key="ind" :class="{ listCont: true, bigWit: unSystemBoardList.length % 2 == 0 && ind + 1 == unSystemBoardList.length }">
        <span class="closeBox iconfont icon-shanchu1" @click="delBoardHandle(item.id)" />
        <div class="title">
          <span>{{ item.name }}</span>
          <ChartsFilter @timeCallback="timeCallback" @typeCallback="typeCallback" :mark="item.id" :isTypeSelectShow="false" />
        </div>
        <div class="cont" :key="restKey" v-if="item.chartsData">
          <line-chart :key="restKeyList[ind]" :chart-data="item.chartsData" width="100%" height="240px" />
        </div>
        <div class="cont" v-if="!item.chartsData" style="text-align: center; line-height: 200px;">
          暂无数据！
        </div>
      </div>
    </div>
    <div class="addDashboard">
      <div class="addBut" @click.stop="() => (boardShow = true)">编辑看板
        <div class="dishboardSelect" v-show="boardShow">
          <span @click="openAddBoard">编辑看板</span>
          <span @click="() => $router.push('/addDashboard')">+添加看板</span>
        </div>
      </div>
    </div>
    <el-dialog v-model="dialogVisible" width="345px" center>
      <template #title>
        <div class="dialogTitle">编辑看板</div>
      </template>
      <el-checkbox-group v-model="checkList" class="checkbox">
        <el-checkbox :value="'1'" disabled>设备分布</el-checkbox>
        <el-checkbox :value="'2'">异常设备</el-checkbox>
        <el-checkbox :value="'3'">异常趋势</el-checkbox>
        <el-checkbox :value="'4'">异常TOP10</el-checkbox>
      </el-checkbox-group>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" size="small" @click="addBoardHanle">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
/**
 * Dashboard（Vue 3 script setup）
 * mqtt / moment / $set($delete) 等 Vue2 API → 直接函数调用；业务流零改动
 */
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import moment from 'moment'
import mqtt from 'mqtt'
import BaiduMap from '@/components/BaiduMap/index.vue'
import totleCont from './components/totleCont.vue'
import BarChart from '@/components/Charts/BarChart.vue'
import LineChart from '@/components/Charts/LineChart.vue'
import OneLineChart from '@/components/Charts/OneLineChart.vue'
import PieChart from '@/components/Charts/PieChart.vue'
import ChartsFilter from '@/components/ChartsFilter/index.vue'
import {
  boardSystemBoard,
  monitor,
  quotaNumberQuota,
  statusCollect,
  deviceList,
  deviceInfo,
  trendDatas,
  boardList,
  boardData,
  top10Alarm,
  delBoard,
  getUnSystemPanel,
  addBoard,
  boardStatus
} from '@/api/dashboard'

const router = useRouter()

const tableData = ref<any[]>([])
const boardShow = ref(false)
const monitor = ref<string[]>([])
const statusCollectData = ref<any[]>([])
const mapData = ref<any[]>([])
const boardSystemBoard = ref<any[]>([]) // 系统模块
const dialogVisible = ref(false)
const checkList = ref<string[]>(['1'])
const unSystemBoardList = ref<any[]>([]) // 非系统面板
const top10Data = ref<{}>({})
const restKeyList = ref<any[]>([])
const restKey = ref(0)
const delAct = ref(false)
const checkNum = ref(NaN)
const chartRest = ref(0)
const restTop = ref(0)
const trendChartDatas = ref<string[]>([]) // 异常趋势图数据

onMounted(() => {
  init()
})

function init() {
  getMonitor() // 监控设备数 - 设备数和报警设备数量
  getStatusCollect() // 设备状态分布 - 首页环形图数据
  getIndexPanel() // 监控设备数 - 设备数和报警设备数量
  getDeviceList() // 地图 - 根据经纬度获取设备信息
  getUnSystemPanel() // 获取首页非系统面板模块
}

// 获取首页系统面板模块
async function getIndexPanel() {
  const res: any = await boardSystemBoard()
  boardSystemBoard.value = res
  chartRest.value++
  res.forEach((element: any) => {
    switch (element.id) {
      case 2: {
        getMqttData() // 异常设备实时数据 今天
        break
      }
      case 3: {
        getTrendData() // 异常趋势
        break
      }
      case 4: {
        getTop10() // 异常数量Top10 数据获取
        break
      }
    }
  })
}

// 异常设备实时数据 今天
function getMqttData() {
  const client = mqtt.connect('ws://172.17.0.231/mqtt', {
    port: 8083,
    clientId: 'webclient' + Math.floor(Math.random() * 1000),
    username: 'admin',
    password: '123456',
    clean: true
  })
  client.on('connect', function () {
    client.subscribe('presence', function () {
      client.subscribe('/device/alarm', { qos: 1 }, (error: any) => {
        if (!error) {
          console.log('订阅成功')
        } else {
          console.log('订阅失败')
        }
      })
    })
  })
  // 接收消息处理
  client.on('message', (topic, message) => {
    // console.log('收到来自', topic, '的消息', message.toString())
    const msg: { [index: string]: any } = JSON.parse(message.toString())
    msg.time = moment().format('YYYY-MM-DD HH:ss:mm')
    if (tableData.value.length <= 12) {
      tableData.value.unshift(msg)
    } else {
      tableData.value.unshift(msg)
      tableData.value.pop()
    }
  })
  // 断开发起重连
  client.on('reconnect', (error: any) => {
    console.log('正在重连:', error)
  })
  // 链接异常处理
  client.on('error', (error: any) => {
    console.log('连接失败:', error)
  })
}

// 获取首页非系统面板模块
async function getUnSystemPanel() {
  const res: any = await getUnSystemPanel()
  unSystemBoardList.value = res
  unSystemBoardList.value.forEach((element: any) => {
    getBoardData(element)
  })
  if (res.length == 0) {
    restTop.value++
  }
}

// 自定义面板 - 用列表中的对应ID获取信息
async function getBoardData(item: any, type?: number) {
  const oneHourSt = moment().subtract('hour', 1).format('YYYY-MM-DD HH:mm:ss')
  const oneHourEt = moment().format('YYYY-MM-DD HH:mm:ss')
  // 1天的时间
  const oneDaySt = moment().format('YYYY-MM-DD 00:00:00')
  const oneDayEt = moment().format('YYYY-MM-DD 23:59:59')
  // 7天的时间
  const DayTimeSt = moment().subtract('days', 6).format('YYYY-MM-DD 00:00:00')
  const DayTimeEt = moment().format('YYYY-MM-DD 23:59:59')
  let params = { startTime: DayTimeSt, endTime: DayTimeEt, type: '3' }
  if (type == 0) {
    params = { startTime: oneHourSt, endTime: oneHourEt, type: '1' }
  }
  if (type == 1) {
    params = { startTime: oneDaySt, endTime: oneDayEt, type: '2' }
  }
  const res: any = await boardData({ id: item.id, ...params })
  if (res.xdata) {
    item.chartsData = res
    if (Number.isNaN(checkNum.value)) {
      restKeyList.value.push(0)
    } else {
      restKeyList.value[checkNum.value]++
      // 旧 this.$set → Vue3 响应式数组直接赋值
      restKeyList.value[checkNum.value] = restKeyList.value[checkNum.value]
    }
  } else {
    item.chartsData = { name: res.name, series: [], xdata: [] }
    restKeyList.value[checkNum.value] = restKeyList.value[checkNum.value]
  }
  if (delAct.value && restKeyList.value.length == unSystemBoardList.value.length) {
    restKey.value++
    delAct.value = false
  }
}

// 监控设备数 - 设备数和报警设备数量
async function getMonitor() {
  const res: any = await monitor()
  monitor.value = res
}

// 设备状态分布 - 首页环形图数据
async function getStatusCollect() {
  const res: any = await statusCollect({})
  statusCollectData.value = res
}

// 地图 - 根据经纬度获取设备信息
async function getDeviceList() {
  const res: any = await deviceList({ lon: 116.400244, lat: 39.92556, distance: 10000 })
  mapData.value = res
}

// 地图 - 查询设备详情 - 未使用
async function getDeviceInfo() {
  const res: any = await deviceInfo({})
  // console.log(222, res)
}

// 异常趋势图
async function getTrendData(type?: number) {
  const oneHourSt = moment().subtract('hour', 1).format('YYYY-MM-DD HH:mm:ss')
  const oneHourEt = moment().format('YYYY-MM-DD HH:mm:ss')
  // 1天的时间
  const oneDaySt = moment().format('YYYY-MM-DD 00:00:00')
  const oneDayEt = moment().format('YYYY-MM-DD 23:59:59')
  // 7天的时间
  const DayTimeSt = moment().subtract('days', 6).format('YYYY-MM-DD 00:00:00')
  const DayTimeEt = moment().format('YYYY-MM-DD 23:59:59')
  let params = { startTime: DayTimeSt, endTime: DayTimeEt, type: '3' }
  if (type == 0) {
    params = { startTime: oneHourSt, endTime: oneHourEt, type: '1' }
  }
  if (type == 1) {
    params = { startTime: oneDaySt, endTime: oneDayEt, type: '2' }
  }
  const res: any = await trendDatas(params)
  trendChartDatas.value = res
  chartRest.value++
}

// 异常数量Top10
async function getTop10(type?: number) {
  const oneHourSt = moment().subtract('hour', 1).format('YYYY-MM-DD HH:mm:ss')
  const oneHourEt = moment().format('YYYY-MM-DD HH:mm:ss')
  // 1天的时间
  const oneDaySt = moment().format('YYYY-MM-DD 00:00:00')
  const oneDayEt = moment().format('YYYY-MM-DD 23:59:59')
  // 7天的时间
  const DayTimeSt = moment().subtract('days', 6).format('YYYY-MM-DD 00:00:00')
  const DayTimeEt = moment().format('YYYY-MM-DD 23:59:59')
  let params = { startTime: DayTimeSt, endTime: DayTimeEt, type: '3' }
  if (type == 0) {
    params = { startTime: oneHourSt, endTime: oneHourEt, type: '1' }
  }
  if (type == 1) {
    params = { startTime: oneDaySt, endTime: oneDayEt, type: '2' }
  }
  const res: any = await top10Alarm(params)
  let chartsData: { [index: string]: any } = { XData: [], YData: [], nameList: [] }
  res.reverse().forEach((item: any) => {
    chartsData.nameList.push(item.deviceId)
    chartsData.XData.push(item.heapValue)
    chartsData.YData.push(item.deviceId)
  })
  top10Data.value = chartsData
  restTop.value++
}

// 看板删除
async function delBoardHandle(id: number) {
  try {
    await ElMessageBox.confirm('确认删除?', '', {
      confirmButtonText: '确定',
      cancelButtonText: '取消'
    })
    delAct.value = true
    const res: any = await delBoard(id)
    if (id <= 4) {
      getIndexPanel()
    } else {
      restKeyList.value = []
      getUnSystemPanel()
    }
  } catch (err) {
    console.log('取消操作！')
  }
}

// 打开编辑看板
function openAddBoard() {
  dialogVisible.value = true
  checkList.value = boardSystemBoard.value.map((res: any) => String(res.id))
}

// 添加看板
async function addBoardHanle() {
  const idList = ['1', '2', '3', '4']
  const params = idList.map((res: any) => {
    const st = checkList.value.indexOf(res) == -1 ? true : false
    return { boardId: Number(res), disable: res == '1' ? false : st }
  })
  const res: any = await boardStatus(params)
  getIndexPanel()
  dialogVisible.value = false
}

function bmMarkerCallback(_res: object) {
  router.push('/data/info')
}

// 时间切换
function timeCallback({ type, mark }: any) {
  if (mark == 'top') {
    getTop10(type)
  }
  if (mark == 'trend') {
    getTrendData(type)
  }
  if (typeof mark == 'number') {
    console.log(type, mark)
    for (let i = 0; i <= unSystemBoardList.value.length; i++) {
      if ((unSystemBoardList.value[i] as any).id == mark.toString()) {
        getBoardData(unSystemBoardList.value[i], type)
        checkNum.value = i
        return
      }
    }
  }
}

function typeCallback(_res: any) {
  // 旧实现空函数
}
</script>
