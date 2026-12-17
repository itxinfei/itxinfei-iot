<template>
  <div class="login-container">
    <el-form
      ref="loginFormRef"
      :model="loginForm"
      :rules="loginRules"
      class="login-form"
      autocomplete="on"
      label-position="left"
    >
      <div class="title-container">
        <h3 class="title">
          <img src="../../assets/loginIcon.png" alt="">
        </h3>
      </div>

      <el-form-item prop="username">
        <el-input
          ref="usernameRef"
          v-model="loginForm.username"
          name="username"
          type="text"
          autocomplete="on"
          placeholder="请输入用户名"
        />
      </el-form-item>

      <el-form-item prop="password">
        <el-input
          :key="passwordType"
          ref="passwordRef"
          v-model="loginForm.password"
          :type="passwordType"
          placeholder="请输入密码"
          name="password"
          autocomplete="on"
          @keyup.enter="handleLogin"
        />
        <span class="show-pwd" @click="showPwd" />
      </el-form-item>

      <el-button :loading="loading" type="primary" class="submit" @click.prevent="handleLogin">
        登录
      </el-button>
    </el-form>
  </div>
</template>

<script setup lang="ts">
/**
 * Login（Vue 3 script setup）
 * Element UI → Element Plus：Form ref validate 回调不变；focus 仍走 ref.expose
 * .native 修饰符移除；$message → ElMessage
 */
import { reactive, ref, nextTick, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { FormInstance, FormItemRule } from 'element-plus'
import type { LocationQuery } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/modules/user'
import { isValidUsername } from '@/utils/validate'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const usernameRef = ref<FormInstance>()
const passwordRef = ref<FormInstance>()
const loginFormRef = ref<FormInstance>()

const loginForm = reactive({
  username: 'admin',
  password: 'admin'
})

function validateUsername(_rule: any, value: string, callback: (err?: Error) => void) {
  if (!isValidUsername(value)) {
    callback(new Error('请输入正确的账号'))
  } else {
    callback()
  }
}

function validatePassword(_rule: any, value: string, callback: (err?: Error) => void) {
  if (value.length < 5) {
    callback(new Error('请输入正确的密码'))
  } else {
    callback()
  }
}

const loginRules = {
  username: [{ validator: validateUsername, trigger: 'blur' } as FormItemRule],
  password: [{ validator: validatePassword, trigger: 'blur' } as FormItemRule]
}

const passwordType = ref('password')
const loading = ref(false)
const redirect = ref<string | undefined>(undefined)
const otherQuery = ref<Record<string, string>>({})

// 旧 @Watch('$route', { immediate: true })
function syncFromRoute() {
  const query = route.query as LocationQuery
  if (query) {
    redirect.value = query.redirect as string | undefined
    otherQuery.value = getOtherQuery(query)
  }
}
syncFromRoute()
watch(() => route.query, syncFromRoute)

onMounted(() => {
  if (loginForm.username === '') {
    usernameRef.value?.focus()
  } else if (loginForm.password === '') {
    passwordRef.value?.focus()
  }
})

function showPwd() {
  passwordType.value = passwordType.value === 'password' ? '' : 'password'
  nextTick(() => {
    passwordRef.value?.focus()
  })
}

function getOtherQuery(query: LocationQuery): Record<string, string> {
  return Object.keys(query).reduce((acc: Record<string, string>, cur: string) => {
    if (cur !== 'redirect') {
      acc[cur] = query[cur] as string
    }
    return acc
  }, {})
}

async function handleLogin() {
  await loginFormRef.value?.validate(async (valid: boolean) => {
    if (valid) {
      loading.value = true
      try {
        const res: any = await userStore.Login(loginForm)
        if (res.success) {
          router.push({
            path: redirect.value || '/',
            query: otherQuery.value
          })
          // Just to simulate the time of the request
          setTimeout(() => {
            loading.value = false
          }, 0.5 * 1000)
        } else {
          ElMessage.error('用户名或密码错误')
          loading.value = false
        }
      } catch (err) {
        loading.value = false
      }
    } else {
      return false
    }
  })
}
</script>

<style lang="scss">
@supports (-webkit-mask: none) and (not (cater-color: $loginCursorColor)) {
  .login-container .el-input {
    input {
      color: $loginCursorColor;
    }

    input::first-line {
      color: $lightGray;
    }
  }
}

.login-container {
  .el-input {
    display: inline-block;
    height: 47px;
    width: 85%;

    input {
      height: 47px;
      background: transparent;
      border: 0px;
      border-radius: 0px;
      padding: 12px 5px 12px 15px;
      color: $lightGray;
      caret-color: $loginCursorColor;
      -webkit-appearance: none;

      &:-webkit-autofill {
        box-shadow: 0 0 0px 1000px $loginBg inset !important;
        -webkit-text-fill-color: #fff !important;
      }
    }
  }

  .el-form-item {
    border: 1px solid #cdcdcd;
    background: #ffffff;
    border-radius: 5px;
    color: #000000;
  }

  .el-form-item__error {
    line-height: 15px;
  }

  .el-form-item__error::before {
    font-family: "iconfont" !important;
    font-size: 12px;
    margin-right: 5px;
    font-style: normal;
    content: "\e605";
    color: #f00;
  }
}
</style>

<style lang="scss" scoped>
.login-container {
  position: relative;
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: url("../../assets/background.png") no-repeat center center;
  background-size: cover;

  .login-form {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 450px;
    height: 400px;
    padding-left: 34px;
    padding-right: 34px;
    overflow: hidden;
    background-color: #ffffff;
    border-radius: 10px;

    .submit {
      width: 100%;
      margin-top: 20px;
      border: none;
      height: 50px;
      background: #5584ff;
    }
  }

  .tips {
    font-size: 14px;
    color: #fff;
    margin-bottom: 10px;

    span {
      &:first-of-type {
        margin-right: 16px;
      }
    }
  }

  .svg-container {
    padding: 6px 5px 6px 15px;
    color: $darkGray;
    vertical-align: middle;
    width: 30px;
    display: inline-block;
  }

  .title-container {
    position: relative;
    margin-top: 35px;
    margin-bottom: 35px;

    .title {
      font-size: 26px;
      color: $lightGray;
      margin: 0px auto 0px auto;
      text-align: center;
      font-weight: bold;
    }
  }

  .show-pwd {
    position: absolute;
    right: 10px;
    top: 7px;
    font-size: 16px;
    color: $darkGray;
    cursor: pointer;
    user-select: none;
  }
}
</style>
