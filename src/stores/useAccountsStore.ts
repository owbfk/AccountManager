// src/stores/accounts.ts
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
export interface LabelItem { text: string }
export interface Account {
  id: number
  label: LabelItem[]
  type: 'LDAP' | 'Local'
  login: string
  password: string | null
}

const STORAGE_KEY = 'accounts_v1'

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([])
  const nextId = ref<number>(1)

  // Загрузка из localStorage при инициализации
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed.accounts)) accounts.value = parsed.accounts
      if (typeof parsed.nextId === 'number') {
        nextId.value = parsed.nextId
      } else if (accounts.value.length > 0) {
        nextId.value = Math.max(...accounts.value.map(a => a.id)) + 1
      }
    }
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn('Не удалось загрузить сохранённые аккаунты:', e)
  }

  // Автосохранение в localStorage при изменениях
  watch([accounts, nextId], () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ accounts: accounts.value, nextId: nextId.value }))
    } catch (e) {
      console.warn('Ошибка сохранения аккаунтов в localStorage:', e)
    }
  }, { deep: true })

  function addAccount() {
    accounts.value.push({
      id: nextId.value++,
      label: [],
      type: 'LDAP',
      login: '',
      password: null
    })
  }

  function updateAccount(updated: Account) {
    const i = accounts.value.findIndex(a => a.id === updated.id)
    if (i === -1) return
    accounts.value[i] = { ...updated }
  }

  function removeAccount(id: number) {
    accounts.value = accounts.value.filter(a => a.id !== id)
  }

  function clearAll() {
    accounts.value = []
    nextId.value = 1
    try { localStorage.removeItem(STORAGE_KEY) } catch(e) { /* ignore */ }
  }

  return { accounts, addAccount, updateAccount, removeAccount, clearAll }
})
