<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Exames</h1>
      <p class="mt-1 text-sm text-muted">
        Catálogo de exames laboratoriais disponíveis.
      </p>
    </div>

    <CardComponent title="Exames" subtitle="Todos os exames cadastrados no catálogo" icon="chart">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar exame..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="categoryFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todas categorias</option>
            <option value="Hematologia">Hematologia</option>
            <option value="Bioquímica">Bioquímica</option>
            <option value="Urinálise">Urinálise</option>
            <option value="Hormônios">Hormônios</option>
            <option value="Microbiologia">Microbiologia</option>
          </select>
        </div>
      </template>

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
              <th class="py-3 pr-4 font-medium">Código</th>
              <th class="py-3 pr-4 font-medium">Nome do Exame</th>
              <th class="py-3 pr-4 font-medium">Categoria</th>
              <th class="py-3 pr-4 font-medium">Material</th>
              <th class="py-3 pr-4 font-medium">Prazo (horas)</th>
              <th class="py-3 pr-4 font-medium">Valor</th>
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
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.code }}</td>
              <td class="py-3 pr-4 font-medium text-heading">{{ row.name }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', categoryClass(row.category)]">
                  {{ row.category }}
                </span>
              </td>
              <td class="py-3 pr-4">{{ row.material }}</td>
              <td class="py-3 pr-4 text-center">{{ row.deadline }}h</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.price }}</td>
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
                Nenhum exame encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} exames</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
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
onMounted(() => ui.setPageTitle('Exames'))

const rows = [
  { id: '1', code: 'HEM-001', name: 'Hemograma Completo', category: 'Hematologia', material: 'Sangue total', deadline: 4, price: '38,00' },
  { id: '2', code: 'BIO-001', name: 'Glicemia em Jejum', category: 'Bioquímica', material: 'Soro', deadline: 2, price: '22,00' },
  { id: '3', code: 'HOR-001', name: 'TSH Ultrassensível', category: 'Hormônios', material: 'Soro', deadline: 6, price: '45,00' },
  { id: '4', code: 'HOR-002', name: 'T4 Livre', category: 'Hormônios', material: 'Soro', deadline: 6, price: '42,00' },
  { id: '5', code: 'URI-001', name: 'Urina Tipo 1', category: 'Urinálise', material: 'Urina', deadline: 2, price: '18,00' },
  { id: '6', code: 'BIO-002', name: 'Colesterol Total e Frações', category: 'Bioquímica', material: 'Soro', deadline: 4, price: '48,00' },
  { id: '7', code: 'BIO-003', name: 'PCR Ultrassensível', category: 'Bioquímica', material: 'Soro', deadline: 8, price: '62,00' },
  { id: '8', code: 'MIC-001', name: 'Urocultura + Antibiograma', category: 'Microbiologia', material: 'Urina', deadline: 72, price: '85,00' },
  { id: '9', code: 'HEM-002', name: 'VHS (Velocidade de Hemossedimentação)', category: 'Hematologia', material: 'Sangue total', deadline: 2, price: '20,00' },
  { id: '10', code: 'BIO-004', name: 'Triglicerídeos', category: 'Bioquímica', material: 'Soro', deadline: 4, price: '25,00' },
]

const search = ref('')
const categoryFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.name.toLowerCase().includes(search.value.toLowerCase())) return false
    if (categoryFilter.value && r.category !== categoryFilter.value) return false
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

function categoryClass(category: string) {
  if (category === 'Hematologia') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (category === 'Bioquímica') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (category === 'Urinálise') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (category === 'Hormônios') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
