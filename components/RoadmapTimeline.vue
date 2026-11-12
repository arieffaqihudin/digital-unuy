<script setup lang="ts">
import { ArrowRight, MousePointerClick } from 'lucide-vue-next'
import { roadmapPhases, statusLegend } from '~/shared/roadmap-content'

const route = useRoute()
const active = ref(0)

const activePhase = computed(() => roadmapPhases[active.value])

const statusStyles: Record<string, { badge: string; dot: string; panel: string }> = {
  verified: {
    badge: 'border-unu-green/25 bg-unu-green-soft text-unu-green-dark',
    dot: 'bg-unu-green',
    panel: 'border-unu-green/30 bg-unu-green-soft/50'
  },
  planned: {
    badge: 'border-gold/30 bg-[#FBF4DF] text-gold-dark',
    dot: 'bg-gold',
    panel: 'border-gold/30 bg-[#FBF6E7]'
  },
  future: {
    badge: 'border-slate-300 bg-white text-slate-600',
    dot: 'bg-slate-400',
    panel: 'border-line-warm bg-soft-white'
  },
  concept: {
    badge: 'border-sky-200 bg-sky-50 text-sky-800',
    dot: 'bg-sky-600',
    panel: 'border-sky-200 bg-sky-50'
  }
}

function select(index: number, focus = false) {
  const next = (index + roadmapPhases.length) % roadmapPhases.length
  active.value = next
  if (focus) nextTick(() => document.getElementById(roadmapPhases[next].id)?.focus())
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    event.preventDefault()
    select(active.value + 1, true)
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    event.preventDefault()
    select(active.value - 1, true)
  } else if (event.key === 'Home') {
    event.preventDefault()
    select(0, true)
  } else if (event.key === 'End') {
    event.preventDefault()
    select(roadmapPhases.length - 1, true)
  }
}

function syncFromHash() {
  const hash = route.hash.replace(/^#/, '')
  if (!hash) return
  const index = roadmapPhases.findIndex((phase) => phase.id === hash)
  if (index >= 0) active.value = index
}

onMounted(syncFromHash)
watch(() => route.hash, syncFromHash)
</script>

<template>
  <div>
    <!-- Status legend: the reader must know what is verified before reading the phases. -->
    <div class="grid gap-3 border-y border-line-warm py-4 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="item in statusLegend" :key="item.status" class="flex items-start gap-2.5">
        <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" :class="statusStyles[item.status].dot" aria-hidden="true" />
        <p class="text-[12px] leading-5 text-slate-500">
          <span class="font-semibold text-charcoal">{{ item.label }}</span>
          — {{ item.description }}
        </p>
      </div>
    </div>

    <!-- Horizontal phase rail -->
    <div class="mt-8 lg:mt-10">
      <div class="relative">
        <div class="absolute left-5 right-0 top-[23px] hidden h-px bg-charcoal/15 md:block" aria-hidden="true" />
        <div class="grid gap-3 md:grid-cols-3 md:gap-4" role="tablist" aria-label="Fase transformasi 2024–2027" @keydown="onKeydown">
          <button
            v-for="(phase, index) in roadmapPhases"
            :id="phase.id"
            :key="phase.id"
            type="button"
            role="tab"
            :aria-selected="active === index"
            :aria-controls="`phase-panel-${phase.id}`"
            :tabindex="active === index ? 0 : -1"
            class="group relative scroll-mt-28 rounded-xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-hover ease-unu sm:p-5"
            :class="active === index ? 'border-charcoal/25 bg-white shadow-card' : 'border-line-warm bg-white/45 hover:border-charcoal/20 hover:bg-white'"
            @click="select(index)"
          >
            <span
              v-if="index < roadmapPhases.length - 1"
              class="absolute bottom-3 left-[23px] top-12 w-px bg-charcoal/15 md:hidden"
              aria-hidden="true"
            />
            <span class="flex items-start justify-between gap-3">
              <span
                class="relative z-10 grid h-9 w-9 place-items-center rounded-full border bg-white text-[11px] font-bold tabular-nums transition-colors duration-hover"
                :class="active === index ? 'border-charcoal text-charcoal' : 'border-charcoal/15 text-slate-400 group-hover:border-charcoal/30'"
              >
                {{ phase.index }}
              </span>
              <span class="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em]">
                <span class="h-1.5 w-1.5 rounded-full" :class="statusStyles[phase.status].dot" aria-hidden="true" />
                {{ phase.statusLabel }}
              </span>
            </span>
            <span class="mt-5 block text-[12px] font-medium tabular-nums tracking-[0.06em] text-slate-400">{{ phase.years }}</span>
            <span class="mt-1 block text-[19px] font-semibold leading-[1.2] tracking-[-0.025em] text-charcoal">{{ phase.name }}</span>
            <span class="mt-1.5 block text-[13px] leading-5 text-slate-500">{{ phase.focus }}</span>
          </button>
        </div>
      </div>

      <!-- Active phase detail -->
      <Transition name="swap" mode="out-in">
        <div
          :id="`phase-panel-${activePhase.id}`"
          :key="activePhase.id"
          role="tabpanel"
          :aria-labelledby="activePhase.id"
          class="mt-5 grid gap-6 rounded-2xl border border-line-warm bg-white p-5 sm:p-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-10 lg:p-8"
        >
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark">{{ activePhase.years }}</span>
              <span class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em]" :class="statusStyles[activePhase.status].badge">
                <span class="h-1.5 w-1.5 rounded-full" :class="statusStyles[activePhase.status].dot" aria-hidden="true" />
                {{ activePhase.statusLabel }}
              </span>
            </div>
            <h3 class="mt-4 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[30px]">{{ activePhase.name }}</h3>
            <p class="mt-2 text-[16px] font-medium leading-6 text-charcoal/80">{{ activePhase.focus }}</p>
            <p class="mt-3 max-w-2xl text-[14px] leading-[1.7] text-slate-600">{{ activePhase.summary }}</p>

            <div class="mt-6">
              <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Inisiatif utama</p>
              <ul class="mt-3 grid gap-2 sm:grid-cols-3">
                <li v-for="initiative in activePhase.initiatives" :key="initiative.title" class="rounded-lg border border-line-warm bg-soft-white/60 p-3">
                  <p class="text-[13px] font-semibold leading-5 text-charcoal">{{ initiative.title }}</p>
                  <p class="mt-1 text-[12px] leading-5 text-slate-500">{{ initiative.note }}</p>
                </li>
              </ul>
            </div>
          </div>

          <div class="flex flex-col justify-between gap-5 rounded-xl border p-4 sm:p-5" :class="statusStyles[activePhase.status].panel">
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Cara membaca status</p>
              <p class="mt-2 text-[13px] leading-[1.65] text-slate-600">{{ activePhase.statusNote }}</p>
            </div>
            <div v-if="activePhase.evidence?.length" class="border-t border-charcoal/10 pt-4">
              <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">Bukti yang dapat diperiksa</p>
              <NuxtLink
                v-for="link in activePhase.evidence"
                :key="link.to"
                :to="link.to"
                class="group mt-2 flex items-center justify-between gap-3 text-[13px] font-semibold text-charcoal transition-colors duration-micro hover:text-unu-green"
              >
                {{ link.label }}
                <ArrowRight :size="14" class="shrink-0 text-slate-400 transition-transform duration-hover group-hover:translate-x-1" aria-hidden="true" />
              </NuxtLink>
            </div>
            <div v-else class="border-t border-charcoal/10 pt-4">
              <p class="text-[12px] leading-5 text-slate-500">
                Belum ada bukti penyelesaian yang dipublikasikan untuk fase ini. Karena itu, fase ditampilkan sebagai rencana—bukan capaian.
              </p>
            </div>
          </div>
        </div>
      </Transition>
    </div>

    <div class="mt-6 flex flex-col gap-3 border-t border-line-warm pt-5 sm:flex-row sm:items-center sm:justify-between">
      <p class="max-w-2xl text-[12px] leading-5 text-slate-500">
        Tahun yang telah berlalu tidak otomatis berarti fase selesai. Status hanya berubah bila ada bukti yang dapat diperiksa.
      </p>
      <div class="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
        <MousePointerClick :size="14" aria-hidden="true" />
        Klik fase untuk membaca detail
      </div>
    </div>
  </div>
</template>
