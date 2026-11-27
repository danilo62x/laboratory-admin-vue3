<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Dashboard</h1>
        <p class="mt-1 text-sm text-muted">
          Visão geral do laboratório — últimos 30 dias.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card">
          <option>Últimos 30 dias</option>
          <option>Últimos 7 dias</option>
          <option>Este mês</option>
          <option>Este ano</option>
        </select>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" :size="16" /> Nova requisição
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard title="Requisições" value="1.248" icon="file-text" accent="brand" trend="up" trend-value="8,4%" />
      <StatsCard title="Pacientes ativos" value="3.571" icon="users" accent="success" trend="up" trend-value="5,2%" />
      <StatsCard title="Exames realizados" value="9.832" icon="chart" accent="warning" trend="up" trend-value="11,7%" />
      <StatsCard title="Amostras em análise" value="187" icon="package" accent="info" trend="down" trend-value="3,1%" />
    </div>

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <CardComponent title="Exames por mês" subtitle="Volume de análises no trimestre" icon="chart" class="xl:col-span-2">
        <div class="space-y-4">
          <div v-for="row in examsChart" :key="row.label" class="flex items-center gap-4">
            <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
            <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                class="bg-brand-500 transition-all"
                :style="{ width: row.value + '%' }"
              />
            </div>
            <span class="w-20 text-right text-sm font-medium text-heading">
              {{ row.amount }}
            </span>
          </div>
        </div>
      </CardComponent>

      <CardComponent title="Tipos de exame" subtitle="Top 5 mais solicitados" icon="bar-chart">
        <ul class="space-y-4">
          <li v-for="src in examTypes" :key="src.label" class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold"
                :class="src.bg"
              >
                {{ src.label.charAt(0) }}
              </span>
              <div>
                <p class="text-sm font-medium text-heading">{{ src.label }}</p>
                <p class="text-xs text-muted">{{ src.count }} exames</p>
              </div>
            </div>
            <span
              class="text-xs font-semibold"
              :class="src.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'"
            >
              {{ src.delta }}
            </span>
          </li>
        </ul>
      </CardComponent>
    </div>

    <CardComponent title="Requisições recentes" subtitle="Últimas solicitações registradas" icon="file-text">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Requisição</th>
              <th class="py-3 pr-4 font-medium">Paciente</th>
              <th class="py-3 pr-4 font-medium">Exame</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Data</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in recentRequisitions" :key="row.id" class="text-body">
              <td class="py-3 pr-4 font-mono text-xs text-muted">#{{ row.id }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <span class="text-heading">{{ row.patient }}</span>
                </div>
              </td>
              <td class="py-3 pr-4">{{ row.exam }}</td>
              <td class="py-3 pr-4">
                <span
                  :class="[
                    'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                    statusClass(row.status),
                  ]"
                >
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.date }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import StatsCard from '@/components/ui/StatsCard.vue'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()

onMounted(() => ui.setPageTitle('Dashboard'))

const examsChart = [
  { label: 'Jan', value: 55, amount: '1.423' },
  { label: 'Fev', value: 68, amount: '1.870' },
  { label: 'Mar', value: 72, amount: '2.105' },
  { label: 'Abr', value: 85, amount: '2.480' },
  { label: 'Mai', value: 91, amount: '2.812' },
  { label: 'Jun', value: 78, amount: '2.241' },
]

const examTypes = [
  { label: 'Hemograma', count: '3.241', delta: '+12,4%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Glicemia', count: '2.108', delta: '+5,3%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'TSH/T4', count: '1.450', delta: '+8,7%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Urina', count: '987', delta: '-2,1%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Colesterol', count: '743', delta: '+3,9%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
]

const recentRequisitions = [
  { id: 'LAB-00891', initials: 'CS', patient: 'Carlos Souza', exam: 'Hemograma Completo', status: 'Concluído', date: 'Hoje, 09:12' },
  { id: 'LAB-00890', initials: 'MF', patient: 'Mariana Ferreira', exam: 'Glicemia em Jejum', status: 'Em análise', date: 'Hoje, 08:45' },
  { id: 'LAB-00889', initials: 'RO', patient: 'Roberto Oliveira', exam: 'TSH + T4 Livre', status: 'Aguardando', date: 'Ontem, 17:30' },
  { id: 'LAB-00888', initials: 'JN', patient: 'Juliana Nunes', exam: 'Urina Tipo 1', status: 'Concluído', date: 'Ontem, 14:55' },
  { id: 'LAB-00887', initials: 'PA', patient: 'Paulo Andrade', exam: 'Colesterol Total', status: 'Cancelado', date: '26 jun' },
]

function statusClass(status: string) {
  if (status === 'Concluído') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em análise') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Aguardando') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
