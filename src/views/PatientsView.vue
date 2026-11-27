<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Pacientes</h1>
      <p class="mt-1 text-sm text-muted">
        Cadastro de pacientes — pesquise e gerencie registros.
      </p>
    </div>

    <CardComponent title="Pacientes" subtitle="Todos os pacientes cadastrados" icon="users">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar paciente..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="genderFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option value="M">Masculino</option>
            <option value="F">Feminino</option>
          </select>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'paciente' : 'pacientes' }} selecionado{{ selected.length === 1 ? '' : 's' }}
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
              <th class="py-3 pr-4 font-medium">Paciente</th>
              <th class="py-3 pr-4 font-medium">CPF</th>
              <th class="py-3 pr-4 font-medium">Nascimento</th>
              <th class="py-3 pr-4 font-medium">Sexo</th>
              <th class="py-3 pr-4 font-medium">Telefone</th>
              <th class="py-3 pr-4 font-medium">Convênio</th>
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
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.cpf }}</td>
              <td class="py-3 pr-4">{{ row.birthdate }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', row.gender === 'M' ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' : 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500']">
                  {{ row.gender === 'M' ? 'Masculino' : 'Feminino' }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.phone }}</td>
              <td class="py-3 pr-4">{{ row.insurance }}</td>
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
                Nenhum paciente encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} pacientes</span>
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
onMounted(() => ui.setPageTitle('Pacientes'))

const rows = [
  { id: '1', initials: 'CS', name: 'Carlos Souza', cpf: '123.456.789-00', birthdate: '15/03/1982', gender: 'M', phone: '(11) 98765-4321', insurance: 'Unimed' },
  { id: '2', initials: 'MF', name: 'Mariana Ferreira', cpf: '234.567.890-11', birthdate: '22/07/1990', gender: 'F', phone: '(11) 97654-3210', insurance: 'SulAmérica' },
  { id: '3', initials: 'RO', name: 'Roberto Oliveira', cpf: '345.678.901-22', birthdate: '08/11/1975', gender: 'M', phone: '(21) 96543-2109', insurance: 'Bradesco Saúde' },
  { id: '4', initials: 'JN', name: 'Juliana Nunes', cpf: '456.789.012-33', birthdate: '30/04/1995', gender: 'F', phone: '(21) 95432-1098', insurance: 'Particular' },
  { id: '5', initials: 'PA', name: 'Paulo Andrade', cpf: '567.890.123-44', birthdate: '12/09/1968', gender: 'M', phone: '(31) 94321-0987', insurance: 'Amil' },
  { id: '6', initials: 'FM', name: 'Fernanda Melo', cpf: '678.901.234-55', birthdate: '25/01/1987', gender: 'F', phone: '(31) 93210-9876', insurance: 'Unimed' },
  { id: '7', initials: 'DS', name: 'Diego Santos', cpf: '789.012.345-66', birthdate: '03/06/2000', gender: 'M', phone: '(41) 92109-8765', insurance: 'Particular' },
  { id: '8', initials: 'CR', name: 'Camila Rocha', cpf: '890.123.456-77', birthdate: '18/12/1978', gender: 'F', phone: '(41) 91098-7654', insurance: 'Porto Seguro Saúde' },
]

const search = ref('')
const genderFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.name.toLowerCase().includes(search.value.toLowerCase())) return false
    if (genderFilter.value && r.gender !== genderFilter.value) return false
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
</script>
