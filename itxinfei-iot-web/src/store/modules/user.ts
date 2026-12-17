/**
 * 用户 store（Pinia，setup 风格）
 * 迁移映射：vuex-module-decorators 的 @Module/@Action/@Mutation → defineStore；
 * Login/ResetToken/GetUserInfo/LogOut 行为保持一致（localStorage adminId 写入保留）。
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login, logout, getUserInfo } from '@/api/users'
import { getToken, setToken, removeToken } from '@/utils/cookies'

export const useUserStore = defineStore('user', () => {
  const token = ref(getToken() || '')
  const name = ref('')
  const avatar = ref('')
  const introduction = ref('')
  const roles = ref<string[]>([])

  // 登录：成功返回 { success: true }，与旧 UserModule.Login 的调用方约定一致
  async function Login(userInfo: { username: string, password: string }) {
    let { username, password } = userInfo
    username = username.trim()
    const data: any = await login({
      loginName: username,
      password: password
    })
    if (data.token) {
      localStorage.setItem('adminId', data.adminId)
      setToken(data.token)
      token.value = data.token
      return { success: true }
    }
    return { success: false }
  }

  function ResetToken() {
    removeToken()
    token.value = ''
    roles.value = []
  }

  async function GetUserInfo() {
    if (token.value === '') {
      throw Error('GetUserInfo: token is undefined!')
    }
    const { data } = await getUserInfo({})
    if (!data) {
      throw Error('Verification failed, please Login again.')
    }
    const { roles: r, name: n, avatar: a, introduction: i } = data.user
    // roles must be a non-empty array
    if (!r || r.length <= 0) {
      throw Error('GetUserInfo: roles must be a non-null array!')
    }
    roles.value = r
    name.value = n
    avatar.value = a
    introduction.value = i
  }

  async function LogOut() {
    if (token.value === '') {
      throw Error('LogOut: token is undefined!')
    }
    // await logout() // 旧实现里调用被注释，保持
    removeToken()
    token.value = ''
    roles.value = []
  }

  return { token, name, avatar, introduction, roles, Login, ResetToken, GetUserInfo, LogOut }
})
