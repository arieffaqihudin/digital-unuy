<script setup lang="ts">
import { Building2, ChartNoAxesCombined, GraduationCap, Landmark, MessagesSquare } from 'lucide-vue-next'
import { strategicPillars } from '~/shared/roadmap-content'

const icons = {
  campus: Building2,
  services: MessagesSquare,
  data: ChartNoAxesCombined,
  learning: GraduationCap,
  governance: Landmark
} as const

const cardClasses = [
  'lg:col-span-7 bg-charcoal text-white border-charcoal',
  'lg:col-span-5 bg-white text-charcoal border-line-warm',
  'lg:col-span-5 bg-white text-charcoal border-line-warm',
  'lg:col-span-7 bg-sage-soft/70 text-charcoal border-sage/70',
  'lg:col-span-12 bg-white text-charcoal border-line-warm'
]

const darkCard = (index: number) => index === 0
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
    <article
      v-for="(pillar, index) in strategicPillars"
      :key="pillar.id"
      v-reveal="index * 60"
      class="relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-[border-color,box-shadow] duration-hover ease-unu sm:p-7"
      :class="[
        cardClasses[index],
        index === 4 ? 'md:col-span-2 lg:col-span-12 lg:flex-row lg:items-center lg:gap-10' : '',
        index !== 0 ? 'hover:border-charcoal/25 hover:shadow-card' : ''
      ]"
    >
      <span
        class="pointer-events-none absolute right-4 top-2 select-none text-[72px] font-bold leading-none tracking-[-0.06em] sm:text-[92px]"
        :class="darkCard(index) ? 'text-white/[0.06]' : 'text-charcoal/[0.045]'"
        aria-hidden="true"
      >
        {{ pillar.index }}
      </span>

      <div :class="index === 4 ? 'lg:w-[42%] lg:shrink-0' : ''">
        <span
          class="relative z-10 grid h-10 w-10 place-items-center rounded-full border"
          :class="darkCard(index) ? 'border-white/15 bg-white/[0.06] text-sage' : 'border-charcoal/10 bg-ivory text-unu-green'"
        >
          <component :is="icons[pillar.icon]" :size="18" :stroke-width="1.7" aria-hidden="true" />
        </span>
        <h3
          class="relative z-10 mt-5 max-w-md text-[20px] font-semibold leading-[1.25] tracking-[-0.025em] sm:text-[22px]"
          :class="darkCard(index) ? 'text-white' : 'text-charcoal'"
        >
          {{ pillar.title }}
        </h3>
        <p class="relative z-10 mt-2 max-w-md text-[14px] leading-[1.65]" :class="darkCard(index) ? 'text-white/60' : 'text-slate-600'">
          {{ pillar.description }}
        </p>
      </div>

      <ul class="relative z-10 mt-5 flex flex-wrap gap-1.5" :class="index === 4 ? 'lg:mt-0 lg:flex-1' : ''">
        <li
          v-for="item in pillar.items"
          :key="item"
          class="rounded-full border px-2.5 py-1.5 text-[11px] font-medium leading-4 sm:text-[12px]"
          :class="darkCard(index)
            ? 'border-white/15 bg-white/[0.04] text-white/70'
            : index === 3
              ? 'border-charcoal/10 bg-white/60 text-charcoal/75'
              : 'border-line-warm bg-soft-white text-slate-600'"
        >
          {{ item }}
        </li>
      </ul>
    </article>
  </div>
</template>
