<script setup lang="ts">
import { ArrowUp, Boxes, ChartNoAxesCombined, Landmark, Layers3, Workflow } from 'lucide-vue-next'
import { architectureFoundation, architectureLayers, architectureNote } from '~/shared/roadmap-content'

const icons = {
  keputusan: Landmark,
  'data-analitik': ChartNoAxesCombined,
  integrasi: Workflow,
  layanan: Boxes
} as const

const layerClass = (id: string) => {
  if (id === 'keputusan') return 'border-gold/35 bg-gold/[0.07]'
  if (id === 'data-analitik') return 'border-sage/30 bg-sage/[0.05]'
  if (id === 'integrasi') return 'border-white/15 bg-white/[0.035]'
  return 'border-white/10 bg-white/[0.02]'
}
</script>

<template>
  <section id="arsitektur" class="relative overflow-hidden bg-charcoal text-white" aria-labelledby="architecture-title">
    <div class="pointer-events-none absolute inset-0 public-grid-pattern opacity-40" aria-hidden="true" />
    <div class="page-shell relative py-16 sm:py-20 lg:py-24">
      <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
        <div v-reveal class="max-w-2xl">
          <p class="eyebrow-editorial !text-sage">Arsitektur Kampus Cerdas</p>
          <h2 id="architecture-title" class="mt-4 text-[2rem] font-semibold leading-[1.12] tracking-[-0.035em] text-white sm:text-[2.4rem]">
            Dari proses layanan menuju keputusan.
          </h2>
          <p class="mt-4 max-w-xl text-[15px] leading-[1.7] text-white/60">
            Rancangan arsitektur dalam dokumen menghubungkan digitalisasi layanan, integrasi sistem, infrastruktur, data, dan pengambilan keputusan.
          </p>
        </div>
        <div v-reveal="80" class="shrink-0 lg:pb-1">
          <span class="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-soft">
            <span class="h-1.5 w-1.5 rounded-full bg-gold-soft" aria-hidden="true" />
            Rancangan · bukan status implementasi
          </span>
        </div>
      </div>

      <div v-reveal="120" class="mt-10 rounded-2xl border border-white/10 bg-white/[0.025] p-3 sm:p-5 lg:p-6">
        <div class="mb-3 flex items-center justify-between gap-4 px-1">
          <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">Alur arsitektur · dibaca dari bawah ke atas</p>
          <p class="hidden text-[10px] font-semibold uppercase tracking-[0.12em] text-white/30 sm:block">Layanan → Integrasi → Data → Keputusan</p>
        </div>

        <div>
          <div v-for="(layer, index) in architectureLayers" :key="layer.id">
            <article class="grid gap-4 rounded-xl border p-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-5 sm:p-5" :class="layerClass(layer.id)">
              <div class="flex items-start gap-3 sm:flex-col sm:items-center">
                <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-charcoal text-[11px] font-bold tabular-nums text-sage">
                  {{ layer.index }}
                </span>
                <span class="mt-0.5 hidden h-full w-px bg-white/10 sm:block" aria-hidden="true" />
              </div>

              <div class="min-w-0">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <p class="text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">{{ layer.kicker }}</p>
                    <h3 class="mt-1 text-[19px] font-semibold leading-[1.25] tracking-[-0.02em] text-white sm:text-[21px]">{{ layer.title }}</h3>
                  </div>
                  <component :is="icons[layer.id as keyof typeof icons]" :size="19" :stroke-width="1.6" class="mt-0.5 shrink-0 text-white/30" aria-hidden="true" />
                </div>
                <p class="mt-2 max-w-2xl text-[13px] leading-[1.65] text-white/55">{{ layer.description }}</p>

                <ul v-if="layer.id === 'layanan'" class="mt-4 grid gap-1.5 sm:grid-cols-3">
                  <li v-for="item in layer.items" :key="item" class="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[11px] leading-5 text-white/65">
                    {{ item }}
                  </li>
                </ul>
                <ul v-else class="mt-3 flex flex-wrap gap-1.5">
                  <li v-for="item in layer.items" :key="item" class="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium leading-4 text-white/60">
                    {{ item }}
                  </li>
                </ul>
              </div>
            </article>

            <div v-if="index < architectureLayers.length - 1" class="flex justify-center py-1.5 text-white/25" aria-hidden="true">
              <ArrowUp :size="15" />
            </div>
          </div>
        </div>

        <!-- Supporting infrastructure rail from the document diagram -->
        <div class="mt-4 rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-4 sm:p-5">
          <div class="flex items-start gap-3">
            <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-sage">
              <Layers3 :size="16" :stroke-width="1.7" aria-hidden="true" />
            </span>
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">{{ architectureFoundation.kicker }}</p>
              <h3 class="mt-1 text-[17px] font-semibold leading-6 tracking-[-0.02em] text-white">{{ architectureFoundation.title }}</h3>
              <p class="mt-1 max-w-2xl text-[12px] leading-5 text-white/50">{{ architectureFoundation.description }}</p>
            </div>
          </div>
          <div class="mt-4 grid gap-3 sm:grid-cols-3">
            <div v-for="group in architectureFoundation.groups" :key="group.title" class="rounded-lg border border-white/10 bg-charcoal/40 p-3">
              <p class="text-[11px] font-semibold text-white/75">{{ group.title }}</p>
              <ul class="mt-2 flex flex-wrap gap-1">
                <li v-for="item in group.items" :key="item" class="rounded border border-white/10 px-1.5 py-0.5 text-[10px] leading-4 text-white/45">
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-5 flex flex-col gap-2 text-[11px] leading-5 text-white/40 sm:flex-row sm:items-center sm:justify-between">
        <p class="max-w-2xl">{{ architectureNote }}</p>
        <p class="shrink-0">Sumber: diagram arsitektur, dokumen peta jalan 2025.</p>
      </div>
    </div>
  </section>
</template>
