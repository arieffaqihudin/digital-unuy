<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { roadmapPhases } from '~/shared/roadmap-content'

const statusTone: Record<string, string> = {
  verified: 'bg-unu-green',
  planned: 'bg-gold',
  future: 'bg-slate-400',
  concept: 'bg-sky-600'
}
</script>

<template>
  <section class="border-t border-line-warm bg-ivory" aria-labelledby="roadmap-preview-title">
    <div class="page-shell py-14 sm:py-16 lg:py-20">
      <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
        <div v-reveal class="max-w-[760px]">
          <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p class="eyebrow-editorial">Strategi &amp; Peta Jalan</p>
            <span class="h-1 w-1 rounded-full bg-charcoal/20" aria-hidden="true" />
            <p class="text-[12px] font-medium uppercase leading-5 tracking-[0.12em] text-slate-400">Peta Jalan 2024–2027</p>
          </div>
          <h2 id="roadmap-preview-title" class="mt-4 text-[2rem] font-semibold leading-[1.14] tracking-[-0.035em] text-charcoal sm:text-[2.35rem] lg:text-[2.7rem]">
            Dari Fondasi Menuju
            <span class="text-gold-text">Kampus Siap Masa Depan.</span>
          </h2>
          <p class="mt-4 max-w-2xl text-[16px] leading-[1.65] text-slate-600">
            Tiga fase, satu arah: dari fondasi digital menuju kampus yang dipandu data dan AI.
          </p>
        </div>
        <div v-reveal="80" class="shrink-0 lg:pb-1.5">
          <AppButton to="/strategi-roadmap" variant="dark">
            Jelajahi Strategi &amp; Peta Jalan
            <template #right><ArrowRight :size="15" aria-hidden="true" /></template>
          </AppButton>
        </div>
      </div>

      <div v-reveal="120" class="mt-11 lg:mt-14">
        <div class="relative">
          <div class="absolute left-5 right-0 top-[19px] hidden h-px bg-charcoal/15 md:block" aria-hidden="true" />
          <div class="grid gap-7 md:grid-cols-3 md:gap-0">
            <NuxtLink
              v-for="(phase, index) in roadmapPhases"
              :id="`preview-${phase.id}`"
              :key="phase.id"
              :to="`/strategi-roadmap#${phase.id}`"
              class="group relative flex gap-4 md:block md:pr-10 lg:pr-14"
              :aria-label="`${phase.years}: ${phase.name}. ${phase.statusLabel}. Buka fase pada halaman peta jalan.`"
            >
              <span
                v-if="index < roadmapPhases.length - 1"
                class="absolute bottom-2 left-[19px] top-10 w-px bg-charcoal/15 md:hidden"
                aria-hidden="true"
              />
              <span class="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-charcoal/15 bg-ivory text-[12px] font-bold tabular-nums tracking-[0.02em] text-charcoal transition-colors duration-hover ease-unu group-hover:border-unu-green group-hover:text-unu-green">
                {{ phase.index }}
              </span>

              <div class="min-w-0 flex-1 md:mt-5 md:border-t md:border-charcoal/10 md:pt-5">
                <div class="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <p class="text-[18px] font-semibold leading-tight tracking-[-0.02em] text-charcoal sm:text-[19px]">{{ phase.name }}</p>
                  <p class="text-[12px] font-medium tabular-nums tracking-[0.04em] text-slate-400">{{ phase.years }}</p>
                </div>
                <p class="mt-1.5 text-[14px] leading-6 text-slate-600">{{ phase.focus }}</p>
                <p class="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase leading-4 tracking-[0.12em] text-slate-500">
                  <span class="h-1.5 w-1.5 rounded-full" :class="statusTone[phase.status]" aria-hidden="true" />
                  {{ phase.statusLabel }}
                </p>
                <span class="mt-2 flex items-center gap-1.5 text-[12px] font-semibold text-slate-400 transition-colors duration-micro group-hover:text-unu-green md:mt-3">
                  Lihat fase
                  <ArrowRight :size="13" class="transition-transform duration-hover ease-unu group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </NuxtLink>
          </div>
        </div>

        <p class="mt-8 max-w-2xl text-[12px] leading-5 text-slate-500">
          Status mengikuti dokumen peta jalan 2025 dan bukti yang dipublikasikan. Fase yang tahunnya telah berlalu tidak otomatis dianggap selesai.
        </p>
      </div>
    </div>
  </section>
</template>
