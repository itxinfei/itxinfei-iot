<template>
  <div class="alarmManage-container">
    <Tabs :tabsData="tabsData" />
    <div class="topBox">
      <div class="seachBox">
        <el-form :inline="true" :model="formInline" class="demo-form-inline">
          <el-form-item label="报警名称：" class="taglong">
            <el-input v-model="formInline.name" placeholder="请输入报警名称" maxlength="10" />
          </el-form-item>
          <el-form-item label="指标：">
            <el-select v-model="formInline.quotaId" placeholder="全部">
              <el-option label="全部" value="" />
              <el-option v-for="(item, index) in quotaIdSelectData" :key="index" :label="item.name" :value="item.id" />
            </el-select>
          </el-form-item>
          <div class="searchBut" @click="onSubmit"><i class="iconfont icon-sousuo"></i> 搜索</div>
        </el-form>
      </div>
      <div class="butHandle">
        <el-button type="primary" @click="handleClick()" size="small"><span class="iconfont icon-tianjia"></span>添加报警</el-button>
      </div>
    </div>

    <div class="contBox">
      <div class="item" v-for="(item, ind) in tableData" :key="ind">
        <div class="infoList">
          <div class="col"><span class="iconfont icon-baojing"></span>{{ item.quota ? item.quota.name : '--' }} </div>
          <div class="col"><span class="iconfont icon-shuju1"></span>{{ item.name }} </div>
        </div>
        <div class="action">
          <span @click="changeItem(item)" class="iconfont icon-xiugailiebiao" />
          <span @click="delItem(item)" class="iconfont icon-shanchu2" />
        </div>
      </div>
      <div class="noData" v-if="total <= 0">
        <img src="./../../assets/nodata.png" alt="" width="129">
      </div>
    </div>

    <div class="pagination" v-show="total > 20">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :page-sizes="[10, 20, 30, 50]"
        :page-size="formInline.pageSize"
        :current-page="formInline.page"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
      />
    </div>

    <el-dialog v-model="dialogVisible" width="500px" center @close="resetForm">
      <template #title>
        <div class="dialog-title">{{ title }}</div>
      </template>

      <el-form :rules="rules" :model="form" ref="quotaFormRef" label-width="100px">
        <el-form-item prop="name" label="报警名称：">
          <el-input style="width:100%" placeholder="请输入报警名称" v-model="form.name" maxlength="20" size="small" />
        </el-form-item>
        <el-form-item prop="quotaId" label="报警指标：">
          <el-select v-model="form.quotaId" placeholder="请选择报警指标" size="small">
            <el-option v-for="(item, index) in quotaIdSelectData" :key="index" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item prop="webHook" label="web hook：">
          <el-input placeholder="请输入web hook" maxlength="200" v-model="form.webHook" size="small" />
        </el-form-item>
        <el-form-item label="报警阈值：" required>
          <div style="display:flex">
            <div style="flex:1">
              <el-form-item prop="operator">
                <el-select v-model="form.operator" placeholder="请选择" size="small">
                  <el-option label="&gt;" value=">" />
                  <el-option label="&lt;" value="<" />
                  <el-option label="=" value="=" />
                </el-select>
              </el-form-item>
            </div>
            <div style="width: 10px"></div>
            <div style="flex:1">
              <el-form-item prop="threshold">
                <el-input placeholder="请输入报警阀值" v-model.number="form.threshold" maxlength="5" size="small" />
              </el-form-item>
            </div>
          </div>
        </el-form-item>
        <el-form-item prop="level" label="报警级别：">
          <el-radio-group v-model="form.level">
            <el-radio :value="1">一般</el-radio>
            <el-radio :value="2">严重</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="沉默周期：" required>
          <div style="display:flex">
            <div style="flex:1">
              <el-form-item prop="cycle">
                <el-input placeholder="请输入沉默周期" v-model.number="form.cycle" maxlength="5" size="small" />
              </el-form-item>
            </div>
            <div style="width: 20px"></div>
            <div style="flex:1">
              <el-form-item prop="time">
                <el-select v-model="form.time" placeholder="请选择" size="small">
                  <el-option v-for="(item, index) in timeSelectData" :key="index" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
            </div>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="resetForm" size="small" class="butBox">取 消</el-button>
          <el-button type="primary" @click="submitForm" size="small" class="butBox" style="margin-left: 30px;">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
/**
 * alarmManage（Vue 3 script setup）
 * props id 复用为索引确认，避免重复 id 冲突
 */
import { reactive, ref, onMounted, nextTick } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessageBox, ElMessage } from 'element-plus'
import Tabs from '@/components/Tabs/index.vue'
import { alarm, addAlarm, putAlarm, delAlarm } from '@/api/alarmManage'
import { quota } from '@/api/fingerMark'

const formInline = reactive({
  page: 1,
  pageSize: 20,
  name: '',
  quotaId: ''
})
const tableData = ref<any[]>([])
const total = ref(1)
const title = ref('添加报警')
const timeSelectData = [
  { label: '小时', value: '60' },
  { label: '分钟', value: '1' }
]
const quotaIdSelectData = ref<any[]>([])
const dialogVisible = ref(false)
const quotaFormRef = ref<FormInstance>()

const tabsData = [
  { label: '报警日志', url: '/alarmLog/list' },
  { label: '报警管理', url: '/alarmManage/list', selected: true }
]

const form = reactive({
  name: '',
  quotaId: '',
  operator: '',
  threshold: '',
  level: 1 as number,
  cycle: '',
  webHook: '',
  time: ''
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入报警名称', trigger: 'blur' }],
  quotaId: [{ required: true, message: '请选择报警指标', trigger: 'change' }],
  webHook: [{ required: true, message: '请输入webHook', trigger: 'blur' }],
  operator: [{ required: true, message: '请选择的报警阈值', trigger: 'change' }],
  threshold: [{ required: true, message: '请选择的报警阈值', trigger: 'change' }],
  level: [{ required: true, message: '请选择报警级别', trigger: 'change' }],
  cycle: [{ required: true, message: '请输入沉默周期', trigger: 'blur' }]
}

// 是否新增
const isAddPut = ref(true)

function onSubmit() {
  formInline.page = 1
  getList()
}

// 获取报警列表
async function getList() {
  const data: any = await alarm({ ...formInline })
  tableData.value = [...data.items]
  total.value = data.counts
}

// 获取指标
async function getQuotaList() {
  const data: any = await quota({ page: 1, pageSize: 1000 })
  quotaIdSelectData.value = [...data.items]
}

function handleSizeChange(val: number) {
  formInline.pageSize = val
  getList()
}

function handleCurrentChange(val: number) {
  formInline.page = val
  getList()
}

// 添加报警提交
async function submitForm() {
  await quotaFormRef.value?.validate(async (valid: boolean) => {
    if (valid == true) {
      let params: any = { ...form }
      if (form.time == '60') {
        params.cycle = params.cycle * 60
      }
      if (isAddPut.value) {
        delete (form as any).id
        const data: any = await addAlarm(params)
      } else {
        const data: any = await putAlarm(params)
      }
      getList()
      dialogVisible.value = false
      quotaFormRef.value?.resetFields()
    }
  })
}

// 添加报警
function handleClick() {
  dialogVisible.value = true
  isAddPut.value = true
  title.value = '添加报警'
  ;(form as any).time = '1'
  nextTick(() => {
    quotaFormRef.value?.resetFields()
  })
}

// 修改报警
function changeItem(item: any) {
  title.value = '修改报警'
  dialogVisible.value = true
  isAddPut.value = false
  if (item.cycle % 60 == 0) {
    item.time = '60'
    item.cycle = item.cycle / 60
  } else {
    item.time = '1'
  }
  nextTick(() => {
    Object.assign(form, item)
  })
}

// 删除报警
async function delItem(item: any) {
  try {
    await ElMessageBox.confirm('确认删除?', '', {
      confirmButtonText: '确定',
      cancelButtonText: '取消'
    })
    const data: any = await delAlarm(item.id)
    getList()
  } catch (err) {
    console.log('取消操作！')
  }
}

function resetForm() {
  quotaFormRef.value?.resetFields()
  dialogVisible.value = false
}

onMounted(() => {
  getList()
  getQuotaList()
})
</script>

<style lang="scss">
.alarmManage {
  &-container {
    .el-input--small .el-input__inner {
      width: 100% !important;
    }

    .el-select--small {
      width: 100%;
    }

    .el-dialog--center .el-dialog__body {
      padding: 25px 30px 30px;
    }

    .taglong .el-form-item__content {
      width: calc(100% - 85px) !important;
    }
  }
}
</style>

<style lang="scss" scoped>
.alarmManage {
  &-container {
    background: #f3f4f7;
    padding: 28px 35px;

    .topBox {
      padding: 0 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .butHandle {
        .iconfont {
          margin-right: 5px;
          position: relative;
          top: 1px;
        }
      }
    }

    .seachBox {
      margin-top: 20px;

      .searchBut {
        display: inline-block;
        position: relative;
        left: -10px;
        width: 89px;
        cursor: pointer;
        height: 40px;
        line-height: 38px;
        text-align: center;
        background: #ffffff;
        border: 1px solid #5584ff;
        border-radius: 4px;
        color: #5584ff;
      }
    }

    .contBox {
      display: flex;
      flex-wrap: wrap;
      font-size: 14px;

      .item {
        width: calc(50% - 14px);
        height: 44px;
        line-height: 44px;
        background: #fff;
        border-radius: 2px;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        margin: 7px 7px;

        .infoList {
          display: flex;
          flex: 1;
          padding-left: 25px;

          .col {
            flex: 1;
            color: #20232a;
          }

          div:last-child {
            flex: 2;
          }

          .iconfont {
            font-size: 14px;
            margin-right: 10px;
            color: #afb6ca;
          }
        }

        .action {
          padding-right: 40px;

          span {
            display: inline-block;
            cursor: pointer;
            color: #5584FF;
            margin: 0 10px;
            font-size: 20px;
          }

          span:last-child {
            color: #f00;
          }
        }

        &:hover {
          transition: 500ms ease;
          transform: scale(1.02, 1.1);
        }
      }
    }

    .butBox {
      width: 80px;
      height: 36px;
      border-radius: 4px;
    }
  }
}
</style>
