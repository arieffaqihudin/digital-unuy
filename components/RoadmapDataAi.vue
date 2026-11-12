<script setup lang="ts">
import { ArrowRight, Database, Sparkles } from 'lucide-vue-next'
import { dataAiNote, dataDomains } from '~/shared/roadmap-content'

const active = ref(0)
const activeDomain = computed(() => dataDomains[active.value])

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
    select(dataDomains.length - 1, true)
  }
}

function select(index: number, focus = false) {
  const next = (index + dataDomains.length) % dataDomains.length
  active.value = next
  if (focus) nextTick(() => document.getElementById(`data-tab-${dataDomains[next].id}`)?.focus())
}
</script>

<template>
  <section id="data-ai" class="section-space bg-white" aria-labelledby="data-ai-title">
    <div class="page-shell">
      <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
        <div v-reveal class="max-w-2xl">
          <p class="eyebrow-editorial">Arah Data &amp; AI</p>
          <h2 id="data-ai-title" class="section-title mt-4">Data menjadi berguna ketika sampai pada keputusan.</h2>
          <p class="mt-4 max-w-xl text-[16px] leading-[1.7] text-slate-600">
            Dokumen mengarahkan integrasi data universitas dan penggunaan AI untuk mempercepat, mempertajam, serta meningkatkan akurasi keputusan layanan kampus.
          </p>
        </div>
        <div v-reveal="80" class="shrink-0 lg:pb-1">
          <span class="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#FBF6E7] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-dark">
            <span class="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Arah strategis · bukan data waktu nyata
          </span>
        </div>
      </div>

      <div class="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-start lg:gap-12">
        <div v-reveal class="lg:pr-2">
          <p class="text-[15px] leading-[1.75] text-slate-600">
            Empat domain data menjadi titik awal: mahasiswa, keuangan, kepegawaian, dan riset. AI diposisikan sebagai alat bantu analisis—bukan pengganti pertimbangan pimpinan.
          </p>

          <ol class="mt-7 space-y-5">
            <li class="flex gap-4">
              <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-warm bg-ivory text-unu-green">
                <Database :size="16" :stroke-width="1.7" aria-hidden="true" />
              </span>
              <div class="border-b border-line-warm pb-5">
                <p class="text-[14px] font-semibold leading-5 text-charcoal">Data universitas</p>
                <p class="mt-1 text-[13px] leading-5 text-slate-500">Empat domain utama yang disebut dalam dokumen peta jalan.</p>
              </div>
            </li>
            <li class="flex gap-4">
              <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-warm bg-ivory text-unu-green">
                <Sparkles :size="16" :stroke-width="1.7" aria-hidden="true" />
              </span>
              <div class="border-b border-line-warm pb-5">
                <p class="text-[14px] font-semibold leading-5 text-charcoal">Analitik &amp; AI</p>
                <p class="mt-1 text-[13px] leading-5 text-slate-500">Pola, proyeksi, dan sinyal awal—bukan sekadar laporan historis.</p>
              </div>
            </li>
            <li class="flex gap-4">
              <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-unu-green/20 bg-unu-green-soft text-unu-green">
                <ArrowRight :size="16" :stroke-width="1.7" aria-hidden="true" />
              </span>
              <div>
                <p class="text-[14px] font-semibold leading-5 text-charcoal">Keputusan</p>
                <p class="mt-1 text-[13px] leading-5 text-slate-500">Tindakan yang lebih cepat, tepat, dan dapat dipertanggungjawabkan.</p>
              </div>
            </li>
          </ol>
        </div>

        <div v-reveal="100" class="overflow-hidden rounded-2xl border border-line-warm bg-soft-white">
          <div class="paper-grid border-b border-line-warm p-3 sm:p-4">
            <div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4" role="tablist" aria-label="Domain data universitas" @keydown="onKeydown">
              <button
                v-for="(domain, index) in dataDomains"
                :id="`data-tab-${domain.id}`"
                :key="domain.id"
                type="button"
                role="tab"
                :aria-selected="active === index"
                :aria-controls="`data-panel-${domain.id}`"
                :tabindex="active === index ? 0 : -1"
                class="min-h-[48px] rounded-lg border px-2 py-2 text-[12px] font-semibold leading-4 transition duration-hover ease-unu"
                :class="active === index
                  ? 'border-charcoal bg-charcoal text-white shadow-card'
                  : 'border-line-warm bg-white/70 text-slate-500 hover:border-charcoal/25 hover:text-charcoal'"
                @click="select(index)"
              >
                <span class="block text-[9px] font-bold tabular-nums tracking-[0.1em]" :class="active === index ? 'text-sage' : 'text-slate-400'">{{ domain.index }}</span>
                <span class="mt-0.5 block">{{ domain.label }}</span>
              </button>
            </div>
          </div>

          <Transition name="swap" mode="out-in">
            <div
              :id="`data-panel-${activeDomain.id}`"
              :key="activeDomain.id"
              role="tabpanel"
              :aria-labelledby="`data-tab-${activeDomain.id}`"
              class="p-5 sm:p-6"
            >
              <div class="flex flex-wrap items-center justify-between gap-3">
                <p class="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark">Domain {{ activeDomain.index }}</p>
                <span class="inline-flex items-center gap-1.5 rounded-full border border-line-warm bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                  <span class="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                  Arah pemanfaatan
                </span>
              </div>

              <h3 class="mt-3 text-[24px] font-semibold leading-[1.2] tracking-[-0.025em]">{{ activeDomain.label }}</h3>
              <p class="mt-2 text-[14px] leading-[1.7] text-slate-600">{{ activeDomain.lead }}</p>

              <div class="mt-5 rounded-xl border border-line-warm bg-white p-4">
                <p class="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Pertanyaan yang diarahkan</p>
                <p class="mt-2 text-[15px] font-medium leading-[1.55] text-charcoal">“{{ activeDomain.question }}”</p>
              </div>

              <div class="mt-5">
                <p class="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Sinyal data</p>
                <ul class="mt-2 flex flex-wrap gap-1.5">
                  <li v-for="signal in activeDomain.signals" :key="signal" class="rounded-full border border-line-warm bg-white px-2.5 py-1 text-[11px] font-medium leading-4 text-slate-600">
                    {{ signal }}
                  </li>
                </ul>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <p class="mt-6 max-w-3xl border-t border-line-warm pt-4 text-[12px] leading-5 text-slate-500">{{ dataAiNote }}</p>
    </div>
  </section>
</template>
