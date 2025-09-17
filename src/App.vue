<template>
  <div id="app">
    <div class="managment">
      <h1>Управление аккаунтами</h1>
      <el-button class="add-new-acc" @click="store.addAccount"type="" :icon="Plus" circle/>
    </div>

    <div class="help-tip">
      <el-tooltip effect="light" placement="right">

        <template #content>
          <span class="tooltip-text">
            Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
          </span>
        </template>

        <el-icon style="font-family: sans-serif;">
          <QuestionFilled style="width: 100px;"/>
        </el-icon>
      </el-tooltip>
    </div>

    <div class="accounts">
      <div class="naming">
        <p style="width: 21%;">Метки</p>
        <p style="width: 21%;">Тип записи</p>
        <p style="flex: 1;">Логин</p>
        <p style="width: 21%;">Пароль</p>
      </div>
      <Account
        v-for="acc in store.accounts"
        :key="acc.id"
        :account="acc"
        @update="store.updateAccount"
        @remove="store.removeAccount"
      />
    </div>
    
    <!-- uncomment bottom lane to display an array of users in real time -->
    <!-- <pre>{{ store.accounts }}</pre> -->
  </div>
</template>

<script lang="ts" setup>
import { QuestionFilled } from '@element-plus/icons-vue'
import { useAccountsStore } from './stores/useAccountsStore.ts'
import Account from './components/Account.vue'
import { Plus } from '@element-plus/icons-vue';
const store = useAccountsStore()
</script>

<style>
#app {
  font-family: sans-serif;
  padding: 20px;
}
p{
  color: rgb(166, 169, 173);
}
.managment{
  display: flex;
  flex-direction: row;
  align-items: end;
  gap: 20px;
  margin-bottom: 1%;
}
.managment h1{
  margin: 0;
}
.managment button{
  margin: 0;
}

.accounts{
  align-items: center;
}
.naming{
  display: flex;
  flex-direction: row;
  padding: 0 52px 0 12px;
  gap: 8px;
}
.add-new-acc {
  border: none;
  padding: 6px 12px;
  margin-bottom: 16px;
}

.help-tip {
  display: inline-flex;
  align-items: center;
  font-size: 40px;
  color: rgb(166, 169, 173);
}
.tooltip-text {
  font-family: sans-serif;
  font-size: 14px;
}
</style>
