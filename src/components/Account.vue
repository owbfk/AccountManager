<template>
  <div class="account">
    <label style="width: 20%;">
      <el-input
        v-model="localAccount.labelRaw"
        @blur="handleUpdate"
        placeholder="Введите метку"
        clearable
        :autosize="{ minRows: 1, maxRows: 4 }"
        type="textarea"
      />
    </label>

    <label style="width: 20%;">
      <el-select v-model="localAccount.type" @change="handleUpdate">
        <el-option value="LDAP">LDAP</el-option>
        <el-option value="Local">Local</el-option>
      </el-select>
    </label>

    <label style="flex: 1;">
      <el-input
        v-model="localAccount.login"
        @blur="handleUpdate"
        placeholder="Введите логин"
        :class="{ error: errors.login }"
        clearable
      />
    </label>

    <label v-if="localAccount.type === 'Local'" style="width: 20%;">
      <el-input
        v-model="localAccount.password"
        @blur="handleUpdate"
        type="password"
        show-password
        placeholder="Введите пароль"
        :class="{ error: errors.password }"
      />
    </label>
    <el-button type="danger" :icon="Delete" circle  @click="remove"/>
  </div>

  <!-- Ошибки -->
  <div v-if="hasErrors" class="errors" style="gap: 2%;">
    <el-alert center show-icon type="error" v-if="errors.login">Логин обязателен</el-alert>
    <el-alert center show-icon type="error" v-if="errors.password">Пароль обязателен для локальной записи</el-alert>
  </div>
</template>

<script lang="ts" setup>
import { defineProps, defineEmits, reactive, computed } from 'vue'
import { Delete } from '@element-plus/icons-vue'

const props = defineProps<{
  account: { id: number; label: any; type: string; login: string; password: string | null }
}>()

const emit = defineEmits<{
  (e: 'update', updatedAccount: any): void
  (e: 'remove', id: number): void
}>()

//локал копия данных
const localAccount = reactive({
  id: props.account.id,
  labelRaw: props.account.label ? props.account.label.map((l: any) => l.text).join(';') : '',
  type: props.account.type,
  login: props.account.login,
  password: props.account.password ?? ''
})

// ошибки валидации
const errors = reactive({ login: false, password: false })
const hasErrors = computed(() => errors.login || errors.password)

function validate() {
  errors.login = !localAccount.login.trim()
  errors.password = localAccount.type === 'Local' && !localAccount.password.trim()
  return !hasErrors.value
}

function handleUpdate() {
  if (!validate()) return
  emit('update', {
    id: localAccount.id,
    type: localAccount.type,
    login: localAccount.login,
    password: localAccount.type === 'Local' ? localAccount.password : null,
    label: localAccount.labelRaw
      ? localAccount.labelRaw.split(';').map((el: string) => ({ text: el.trim() }))
      : []
  })
}

function remove() {
  emit('remove', props.account.id)
}
</script>

<style scoped>
.account {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 12px;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
}
input, select {
  padding: 6px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.error {
  border: 1px solid rgb(247, 137, 137) !important;
  border-radius: 5px;
}
.errors {
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
  color: rgb(247, 137, 137);
  margin: 12px 0 24px;
}
</style>
