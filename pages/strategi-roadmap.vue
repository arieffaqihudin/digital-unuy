<script setup lang="ts">
import { ArrowDown, ArrowRight, ArrowUpRight, CircleCheck } from 'lucide-vue-next'
import { realityLinks, roadmapMeta } from '~/shared/roadmap-content'

usePageSeo({
  title: 'Strategi & Peta Jalan Transformasi Digital | UNU Yogyakarta',
  description:
    'Jelajahi strategi transformasi digital UNU Yogyakarta 2024–2027, dari fondasi digital dan integrasi sistem hingga inovasi berbasis data dan AI.',
  breadcrumbs: [
    { name: 'Beranda', to: '/' },
    { name: 'Strategi & Peta Jalan', to: '/strategi-roadmap' }
  ]
})
</script>

<template>
  <div>
    <!-- A — Hero -->
    <section class="relative overflow-hidden bg-ivory" aria-labelledby="strategy-title">
      <div class="page-shell pb-14 pt-8 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12">
        <Breadcrumbs :items="[{ label: 'Beranda', to: '/' }, { label: 'Strategi & Peta Jalan' }]" />

        <div class="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:items-end lg:gap-16">
          <div v-reveal>
            <p class="eyebrow-editorial">Strategi &amp; Peta Jalan</p>
            <h1 id="strategy-title" class="mt-5 max-w-[860px] text-[2.35rem] font-bold leading-[1.06] tracking-[-0.045em] text-charcoal sm:text-[3.3rem] lg:text-[3.9rem]">
              Dari Fondasi Menuju
              <span class="text-gold-text">Kampus Siap Masa Depan.</span>
            </h1>
            <p class="mt-6 max-w-xl text-[16px] leading-[1.7] text-slate-600 sm:text-[17px]">
              {{ roadmapMeta.supporting }}
            </p>

            <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <AppButton href="#transformation-roadmap" variant="dark">
                Lihat Peta Jalan
                <template #right><ArrowDown :size="15" aria-hidden="true" /></template>
              </AppButton>
              <NuxtLink to="/ekosistem-digital" class="link-arrow">
                Lihat ekosistem yang sudah berjalan
                <ArrowUpRight :size="14" aria-hidden="true" />
              </NuxtLink>
            </div>

            <ul class="mt-8 flex flex-wrap gap-2">
              <li v-for="item in ['Rencana Peta Jalan 2025', '2024–2027', '3 fase · 5 pilar']" :key="item" class="rounded-full border border-line-warm bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                {{ item }}
              </li>
            </ul>
          </div>

          <!-- Editorial dossier: roadmap horizon, no generic tech illustration -->
          <div v-reveal="120" class="relative lg:pb-2">
            <div class="absolute -right-3 top-6 hidden h-[calc(100%-1.5rem)] w-[92%] rounded-2xl border border-gold/20 bg-sage-soft/70 sm:block" aria-hidden="true" />
            <div class="relative rounded-2xl border border-line-warm bg-white p-6 shadow-card sm:p-7">
              <div class="flex items-center justify-between gap-4">
                <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Dokumen sumber</p>
                <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-dark">Peta Jalan 2025</p>
              </div>

              <p class="mt-5 font-semibold leading-[0.82] tracking-[-0.06em] text-charcoal">
                <span class="block text-[clamp(3.6rem,7.2vw,5.6rem)]">2024<span class="text-gold">—</span></span>
                <span class="mt-1 block text-[clamp(3.6rem,7.2vw,5.6rem)] text-gold-text">2027</span>
              </p>

              <div class="mt-6 h-1.5 overflow-hidden rounded-full bg-soft-white" role="img" aria-label="Tiga fase peta jalan: fondasi, optimasi, dan AI">
                <span class="flex h-full">
                  <span class="h-full w-1/3 bg-unu-green" />
                  <span class="h-full w-1/3 bg-gold" />
                  <span class="h-full w-1/3 bg-slate-300" />
                </span>
              </div>
              <div class="mt-2 grid grid-cols-3 gap-2 text-[9px] font-bold uppercase leading-4 tracking-[0.08em] text-slate-400">
                <p>01 · Fondasi</p>
                <p class="text-center">02 · Optimasi</p>
                <p class="text-right">03 · AI</p>
              </div>

              <p class="mt-5 border-t border-line-warm pt-4 text-[11px] leading-[1.6] text-slate-500">
                {{ roadmapMeta.document.note }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- B — Transformation Roadmap -->
    <section id="transformation-roadmap" class="section-space scroll-mt-20 bg-white" aria-labelledby="roadmap-title">
      <div class="page-shell">
        <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
          <div v-reveal class="max-w-2xl">
            <p class="eyebrow-editorial">Peta Jalan Transformasi</p>
            <h2 id="roadmap-title" class="section-title mt-4">Tiga fase menuju kampus yang siap masa depan.</h2>
            <p class="mt-4 max-w-xl text-[16px] leading-[1.7] text-slate-600">
              Setiap fase dibaca bersama statusnya. Perencanaan, implementasi terverifikasi, dan dampak aktual tidak dicampur dalam satu klaim.
            </p>
          </div>
          <div v-reveal="80" class="shrink-0 lg:pb-1">
            <span class="inline-flex items-center gap-2 rounded-full border border-line-warm bg-soft-white px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
              <CircleCheck :size="13" aria-hidden="true" />
              Status berbasis bukti
            </span>
          </div>
        </div>

        <RoadmapTimeline class="mt-9 lg:mt-11" />
      </div>
    </section>

    <!-- C — Five Strategic Pillars -->
    <section id="pilar-strategis" class="section-space scroll-mt-20 bg-ivory" aria-labelledby="pillars-title">
      <div class="page-shell">
        <div class="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end lg:gap-16">
          <div v-reveal>
            <p class="eyebrow-editorial">Lima Pilar Strategis</p>
            <h2 id="pillars-title" class="section-title mt-4 max-w-lg">Lima pilar, satu kerangka.</h2>
          </div>
          <p v-reveal="80" class="max-w-xl text-[15px] leading-[1.7] text-slate-600 lg:justify-self-end">
            Kerangka strategis dari dokumen peta jalan: pengalaman kampus, layanan berbantuan AI, keputusan berbasis data, pembelajaran dan riset, serta tata kelola digital.
          </p>
        </div>

        <RoadmapPillars class="mt-9 lg:mt-11" />

        <p v-reveal class="mt-5 max-w-3xl text-[12px] leading-5 text-slate-500">
          Pilar adalah kerangka perencanaan. Kemunculannya di sini tidak berarti seluruh inisiatif di dalamnya sudah aktif atau diluncurkan.
        </p>
      </div>
    </section>

    <!-- D — Smart Campus Architecture -->
    <RoadmapArchitecture />

    <!-- E — Data & AI Direction -->
    <RoadmapDataAi />

    <!-- F — Future Concepts -->
    <RoadmapConcepts />

    <!-- G — Roadmap to Reality -->
    <section id="roadmap-ke-nyata" class="relative overflow-hidden bg-charcoal text-white" aria-labelledby="reality-title">
      <div class="pointer-events-none absolute inset-0 public-grid-pattern opacity-30" aria-hidden="true" />
      <div class="page-shell relative py-16 sm:py-20 lg:py-24">
        <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
          <div v-reveal class="max-w-2xl">
            <p class="eyebrow-editorial !text-sage">Dari Rencana Menjadi Nyata</p>
            <h2 id="reality-title" class="mt-4 text-[2rem] font-semibold leading-[1.12] tracking-[-0.035em] text-white sm:text-[2.4rem]">
              Arah strategis harus bisa diperiksa.
            </h2>
            <p class="mt-4 max-w-xl text-[15px] leading-[1.7] text-white/60">
              Rencana baru bermakna ketika terhubung dengan produk nyata, dampak terukur, dan dokumentasi yang dapat dibaca.
            </p>
          </div>
          <p v-reveal="80" class="max-w-xs text-[11px] leading-5 text-white/40 lg:pb-1">
            Hanya capaian dengan angka, periode, atau bukti yang ditampilkan. Target peta jalan tidak dihitung sebagai capaian.
          </p>
        </div>

        <div class="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 md:grid-cols-3">
          <NuxtLink
            v-for="(link, index) in realityLinks"
            :key="link.id"
            v-reveal="index * 80"
            :to="link.to"
            class="group flex flex-col justify-between gap-8 bg-charcoal p-5 transition-colors duration-hover hover:bg-charcoal-soft sm:p-6 lg:p-7"
          >
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[0.14em] text-sage">{{ link.kicker }}</p>
              <h3 class="mt-3 text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-white">{{ link.title }}</h3>
              <p class="mt-2 text-[13px] leading-[1.65] text-white/55">{{ link.description }}</p>

              <ul class="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                <li v-for="proof in link.proof" :key="proof.label">
                  <p class="text-[15px] font-semibold leading-5 text-gold-soft">{{ proof.value }}</p>
                  <p class="mt-0.5 text-[11px] leading-4 text-white/40">{{ proof.label }}</p>
                </li>
              </ul>
            </div>

            <span class="inline-flex items-center gap-1.5 text-[13px] font-semibold text-sage transition-colors duration-micro group-hover:text-white">
              {{ link.cta }}
              <ArrowRight :size="14" class="transition-transform duration-hover ease-unu group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </NuxtLink>
        </div>

        <div v-reveal class="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p class="max-w-2xl text-[11px] leading-5 text-white/40">
            Angka dampak mengikuti halaman Dampak Transformasi dan periode yang tercatat di sana. Bukan data waktu nyata dan bukan target perencanaan.
          </p>
          <div class="flex flex-wrap gap-3">
            <AppButton to="/ekosistem-digital" variant="light" size="sm">
              Jelajahi Ekosistem
              <template #right><ArrowUpRight :size="14" aria-hidden="true" /></template>
            </AppButton>
            <NuxtLink to="/tentang" class="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-sage transition hover:text-white">
              Kenali Direktorat
              <ArrowRight :size="13" aria-hidden="true" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
