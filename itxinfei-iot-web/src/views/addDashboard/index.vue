<template>
  <div class="addDishBoard-container">
    <div class="topHander">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>添加看板</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="content">
      <el-form :model="form" label-width="100px" style="padding:10px; position: relative;" ref="formRef" label-position="left">
        <el-form-item label="看板名称：" prop="name">
          <el-input v-model="form.name" size="small" placeholder="请输入看板名称" />
        </el-form-item>
        <div class="fromRow">
          <el-form-item label="选择指标" prop="quota">
            <el-select
              v-model="form.quota"
              filterable
              placeholder="指标（单选）"
              size="small"
              class="select-box"
              @change="getQuotaDevices"
            >
              <el-option
                v-for="item in quotaNumberQuotaArr"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
          <div class="fromCol">
            <el-select
              v-model="form.deviceIdList"
              filterable
              multiple
              placeholder="设备（多选）"
              size="small"
              :multiple-limit="5"
              class="select-box"
            >
              <el-option v-for="item in quotaDevicesArr" :key="item" :label="item" :value="item" />
            </el-select>
          </div>
        </div>
        <div class="butLook" @click="lookHandle"> 预览 </div>
      </el-form>
      <div class="chart-box" v-if="chartShow">
        <div class="chartTop">
          <div>
            <ChartsFilter @timeCallback="timeCallback" mark="look" @typeCallback="typeCallback" :isTypeSelectShow="false" />
          </div>
        </div>
        <line-chart :chart-data="lineChartData" :key="restKey" width="100%" height="300px" />
      </div>

      <div class="submit">
        <el-button @click="cancel" size="small">取消</el-button>
        <el-button type="primary" size="small" @click="onSubmit" style="margin-left:30px">确定</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * addDashboard（Vue 3 script setup）
 */
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import moment from 'moment'
import ChartsFilter from '@/components/ChartsFilter/index.vue'
import LineChart from '@/components/Charts/LineChart.vue'
import {
  boardSystemBoard,
  quotaNumberQuota,
  quotaDevices,
  board,
  addBoard,
  preview
} from '@/api/dashboard'

const router = useRouter()

const form = reactive({
  adminId: '1',
  name: '',
  quota: '',
  deviceIdList: [] as string[],
  system: false
})

const type = ref(3)
const chartShow = ref(false)
const restKey = ref(0)
const lineChartData = ref<any[]>([])

// 指标
const quotaNumberQuotaArr = ref<any[]>([])
// 设备
const quotaDevicesArr = ref<any[]>([])

onMounted(() => {
  getQuotaNumberQuota()
})

// 预览
async function lookHandle(typeOpt?: number) {
  if (!verification()) {
    return
  }
  const start = moment().subtract('days', 6).format('YYYY-MM-DD 00:00:00')
  const end = moment().format('YYYY-MM-DD 23:59:59')
  const oneHourSt = moment().subtract('hour', 1).format('YYYY-MM-DD HH:mm:ss')
  const oneHourEt = moment().format('YYYY-MM-DD HH:mm:ss')
  // 1天的时间
  const oneDaySt = moment().format('YYYY-MM-DD 00:00:00')
  const oneDayEt = moment().format('YYYY-MM-DD 23:59:59')
  // 7天的时间
  const DayTimeSt = moment().subtract('days', 6).format('YYYY-MM-DD 00:00:00')
  const DayTimeEt = moment().format('YYYY-MM-DD 23:59:59')
  let params = { ...form, start: DayTimeSt, end: DayTimeEt, type: '3', quotaId: form.quota }
  if (typeOpt == 0) {
    params = { ...form, start: oneHourSt, end: oneHourEt, type: '1', quotaId: form.quota }
  }
  if (typeOpt == 1) {
    params = { ...form, start: oneDaySt, end: oneDayEt, type: '2', quotaId: form.quota }
  }
  const res: any = await preview(params)
  if (res.xdata) {
    res.name = form.name
    lineChartData.value = res
    chartShow.value = true
    restKey.value++
  } else {
    ElMessage.error('所选设备暂时没有数据可预览！')
  }
}

async function onSubmit() {
  if (!verification()) {
    return
  }
  const params = { ...form, device: form.deviceIdList.join(',') }
  const res: any = await addBoard(params)
  if (res) {
    ElMessage.success('看板添加成功')
    cancel()
  }
}

function verification() {
  const verData = form
  if (!verData.name || verData.name.trim() == '') {
    ElMessage.error('请输入看板名称')
    return false
  }
  if (!verData.quota || String(verData.quota).trim() == '') {
    ElMessage.error('请选择指标')
    return false
  }
  if (verData.deviceIdList.length == 0) {
    ElMessage.error('请选择设备')
    return false
  }
  return true
}

function cancel() {
  router.push('/')
}

function typeCallback(res: any) {
  type.value = res
}

function timeCallback({ type: typeVal }: any) {
  lookHandle(typeVal)
}

// 获取指标
async function getQuotaNumberQuota() {
  const res: any = await quotaNumberQuota()
  quotaNumberQuotaArr.value = [...res.items]
}

// 获取设备
async function getQuotaDevices() {
  form.deviceIdList = []
  const res: any = await quotaDevices({ quotaId: form.quota, page: 1, pageSize: 1000 })
  quotaDevicesArr.value = [...res.items]
}
</script>

<style lang="scss">
.addDishBoard-container {
  .el-breadcrumb {
    font-size: 16px;
  }

  .el-button--small {
    width: 88px;
    height: 36px;
  }
}
</style>

<style lang="scss" scoped>
.addDishBoard {
  &-container {
    height: calc(100vh - 68px);

    .topHander {
      margin: 0 41px;
      padding: 27px 0px 15px 0px;
    }

    .content {
      margin: 0 41px;
      padding: 15px 40px;
      background: #ffffff;
      border-radius: 8px;

      .fromRow {
        display: flex;
      }

      .fromCol {
        position: relative;
        margin-left: 20px;
        top: 2px;
      }

      .chart-box {
        .chartTop {
          display: flex;
          justify-content: space-between;
        }
      }

      .submit {
        text-align: center;
        padding: 10px;
        margin-top: 20px;
      }

      .butLook {
        position: absolute;
        right: 10px;
        bottom: 34px;
        width: 88px;
        line-height: 34px;
        background: #ffffff;
        border: 1px solid #5584ff;
        border-radius: 4px;
        text-align: center;
        font-size: 14px;
        color: #5584FF;
        cursor: pointer;
      }
    }
  }
}
</style>
