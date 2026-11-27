<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Médicos</h1>
      <p class="mt-1 text-sm text-muted">
        Cadastro de médicos solicitantes e conveniados.
      </p>
    </div>

    <CardComponent title="Médicos" subtitle="Todos os médicos cadastrados" icon="user">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar médico..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="specialtyFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todas especialidades</option>
            <option value="Clínica Geral">Clínica Geral</option>
            <option value="Cardiologia">Cardiologia</option>
            <option value="Endocrinologia">Endocrinologia</option>
            <option value="Ginecologia">Ginecologia</option>
            <option value="Neurologia">Neurologia</option>
          </select>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'médico' : 'médicos' }} selecionado{{ selected.length === 1 ? '' : 's' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Excluir</button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="w-12 py-3">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                  @change="toggleAll"
                />
              </th>
              <th class="py-3 pr-4 font-medium">Médico</th>
              <th class="py-3 pr-4 font-medium">CRM</th>
              <th class="py-3 pr-4 font-medium">Especialidade</th>
              <th class="py-3 pr-4 font-medium">Telefone</th>
              <th class="py-3 pr-4 font-medium">Email</th>
              <th class="py-3 pr-4 font-medium">Requisições</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3">
                <input
                  type="checkbox"
                  v-model="selected"
                  :value="row.id"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                />
              </td>
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <span class="font-medium text-heading">{{ row.name }}</span>
                </div>
              </td>
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.crm }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', specialtyClass(row.specialty)]">
                  {{ row.specialty }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.phone }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.email }}</td>
              <td class="py-3 pr-4 text-center font-medium text-heading">{{ row.requisitions }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="eye" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="edit" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                    <IconBase name="trash" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="8" class="py-8 text-center text-sm text-muted">
                Nenhum médico encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} médicos</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
          </div>
        </div>
      </template>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()
onMounted(() => ui.setPageTitle('Médicos'))

const rows = [
  { id: '1', initials: 'JF', name: 'Dr. João Ferreira', crm: 'CRM/SP 124.578', specialty: 'Clínica Geral', phone: '(11) 3001-0200', email: 'joao.ferreira@clinica.com.br', requisitions: 142 },
  { id: '2', initials: 'AL', name: 'Dra. Ana Lima', crm: 'CRM/SP 98.432', specialty: 'Endocrinologia', phone: '(11) 3002-0300', email: 'ana.lima@endocare.com.br', requisitions: 87 },
  { id: '3', initials: 'PR', name: 'Dr. Paulo Ramos', crm: 'CRM/RJ 67.210', specialty: 'Cardiologia', phone: '(21) 3003-0400', email: 'paulo.ramos@cardio.com.br', requisitions: 203 },
  { id: '4', initials: 'BC', name: 'Dra. Beatriz Costa', crm: 'CRM/SP 115.003', specialty: 'Ginecologia', phone: '(11) 3004-0500', email: 'beatriz.costa@gineco.com.br', requisitions: 119 },
  { id: '5', initials: 'MS', name: 'Dr. Marcos Silva', crm: 'CRM/MG 54.871', specialty: 'Neurologia', phone: '(31) 3005-0600', email: 'marcos.silva@neuro.com.br', requisitions: 61 },
  { id: '6', initials: 'RF', name: 'Dra. Renata Faria', crm: 'CRM/SP 132.440', specialty: 'Clínica Geral', phone: '(11) 3006-0700', email: 'renata.faria@clinicageral.com.br', requisitions: 178 },
]

const search = ref('')
const specialtyFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.name.toLowerCase().includes(search.value.toLowerCase())) return false
    if (specialtyFilter.value && r.specialty !== specialtyFilter.value) return false
    return true
  })
)

const allSelected = computed(
  () => filteredRows.value.length > 0 && filteredRows.value.every((r) => selected.value.includes(r.id))
)

function toggleAll() {
  if (allSelected.value) selected.value = []
  else selected.value = filteredRows.value.map((r) => r.id)
}

function specialtyClass(specialty: string) {
  if (specialty === 'Clínica Geral') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (specialty === 'Cardiologia') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  if (specialty === 'Endocrinologia') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (specialty === 'Ginecologia') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500'
}
</script>
