<script setup lang="ts">
import { ArrowRight, ChevronLeft, ChevronRight, MonitorSmartphone } from 'lucide-vue-next'
import { conceptsNote, futureConcepts } from '~/shared/roadmap-content'

const active = ref(0)
const activeConcept = computed(() => futureConcepts[active.value])

function select(index: number) {
  const next = (index + futureConcepts.length) % futureConcepts.length
  active.value = next
}

function prev() {
  select(active.value - 1)
}

function next() {
  select(active.value + 1)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    prev()
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    next()
  }
}

const thumbSrc = (image: string) =>
  image.replace('/strategi-roadmap/', '/strategi-roadmap/concept-thumbs/').replace('.webp', '-thumb.webp')
</script>

<template>
  <section id="future-concepts" class="section-space bg-ivory" aria-labelledby="concepts-title">
    <div class="page-shell">
      <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
        <div v-reveal class="max-w-2xl">
          <p class="eyebrow-editorial">Konsep Masa Depan</p>
          <h2 id="concepts-title" class="section-title mt-4">Eksplorasi kampus cerdas.</h2>
          <p class="mt-4 max-w-xl text-[16px] leading-[1.7] text-slate-600">
            Sebagian dari 12 inovasi kampus cerdas yang dieksplorasi dalam dokumen peta jalan—ditampilkan sebagai arah desain, bukan produk aktif.
          </p>
        </div>
        <div v-reveal="80" class="shrink-0 lg:pb-1">
          <span class="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-sky-800">
            <span class="h-1.5 w-1.5 rounded-full bg-sky-600" aria-hidden="true" />
            Konsep / Eksplorasi Desain
          </span>
        </div>
      </div>

      <div v-reveal="120" class="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,0.58fr)] lg:items-stretch lg:gap-8">
        <!-- Featured mockup -->
        <div class="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-2xl border border-line-warm bg-[#ECEAE0] p-4 sm:min-h-[500px] sm:p-8">
          <span class="pointer-events-none absolute inset-0 paper-grid opacity-50" aria-hidden="true" />
          <span class="absolute left-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-sky-800 shadow-sm">
            Konsep / Eksplorasi Desain
          </span>

          <Transition name="swap" mode="out-in">
            <div :key="activeConcept.id" class="relative z-10 flex w-full items-center justify-center">
              <!-- Mobile frame -->
              <div
                v-if="activeConcept.orientation === 'phone'"
                class="relative h-[400px] w-[202px] overflow-hidden rounded-[2rem] border-[6px] border-charcoal bg-white shadow-soft sm:h-[460px] sm:w-[232px]"
              >
                <span class="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-charcoal/85" aria-hidden="true" />
                <img
                  :src="activeConcept.image"
                  :alt="activeConcept.alt"
                  :width="activeConcept.width"
                  :height="activeConcept.height"
                  class="h-full w-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <!-- Desktop frame -->
              <div v-else class="w-full max-w-[700px] overflow-hidden rounded-xl border border-charcoal/15 bg-white shadow-soft">
                <div class="flex h-7 items-center gap-1.5 border-b border-line-warm bg-soft-white px-3">
                  <span class="h-2 w-2 rounded-full bg-charcoal/15" aria-hidden="true" />
                  <span class="h-2 w-2 rounded-full bg-charcoal/15" aria-hidden="true" />
                  <span class="h-2 w-2 rounded-full bg-charcoal/15" aria-hidden="true" />
                  <span class="ml-2 text-[9px] font-medium tracking-[0.04em] text-slate-400">unu-jogja.ac.id · eksplorasi desain</span>
                </div>
                <img
                  :src="activeConcept.image"
                  :alt="activeConcept.alt"
                  :width="activeConcept.width"
                  :height="activeConcept.height"
                  class="h-[340px] w-full object-cover object-top sm:h-[420px]"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </Transition>
        </div>

        <!-- Caption + controls -->
        <div class="flex flex-col justify-between rounded-2xl border border-line-warm bg-white p-5 sm:p-6">
          <div>
            <div class="flex items-center justify-between gap-3">
              <p class="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                <MonitorSmartphone :size="13" aria-hidden="true" />
                {{ activeConcept.category }}
              </p>
              <p class="text-[11px] font-semibold tabular-nums text-slate-400">
                {{ String(active + 1).padStart(2, '0') }} / {{ String(futureConcepts.length).padStart(2, '0') }}
              </p>
            </div>
            <h3 class="mt-4 text-[25px] font-semibold leading-[1.15] tracking-[-0.03em]">{{ activeConcept.title }}</h3>
            <p class="mt-2 text-[14px] leading-[1.7] text-slate-600">{{ activeConcept.description }}</p>

            <dl class="mt-5 space-y-2 border-t border-line-warm pt-4 text-[11px] leading-5">
              <div class="flex items-baseline justify-between gap-4">
                <dt class="text-slate-400">Sumber visual</dt>
                <dd class="text-right font-medium text-slate-600">Dokumen peta jalan 2025</dd>
              </div>
              <div class="flex items-baseline justify-between gap-4">
                <dt class="text-slate-400">Status</dt>
                <dd class="text-right font-medium text-sky-800">Konsep / eksplorasi desain</dd>
              </div>
              <div class="flex items-baseline justify-between gap-4">
                <dt class="text-slate-400">Data</dt>
                <dd class="text-right font-medium text-slate-600">Ilustratif, bukan data nyata</dd>
              </div>
            </dl>
          </div>

          <div class="mt-6">
            <div class="rounded-xl border border-gold/25 bg-[#FBF6E7] p-3.5">
              <p class="text-[10px] font-bold uppercase tracking-[0.12em] text-gold-dark">Catatan integritas</p>
              <p class="mt-1.5 text-[11px] leading-[1.6] text-slate-600">{{ conceptsNote }}</p>
            </div>

            <div class="mt-4 flex items-center justify-between gap-3">
              <div class="flex gap-1.5">
                <button
                  type="button"
                  class="grid h-11 w-11 place-items-center rounded-lg border border-line-warm bg-white text-charcoal transition hover:border-charcoal/30 hover:bg-soft-white"
                  aria-label="Konsep sebelumnya"
                  @click="prev"
                >
                  <ChevronLeft :size="17" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  class="grid h-11 w-11 place-items-center rounded-lg border border-line-warm bg-white text-charcoal transition hover:border-charcoal/30 hover:bg-soft-white"
                  aria-label="Konsep berikutnya"
                  @click="next"
                >
                  <ChevronRight :size="17" aria-hidden="true" />
                </button>
              </div>
              <p class="text-right text-[10px] leading-4 text-slate-400">Gunakan panah untuk<br />menjelajah konsep</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Thumbnail rail -->
      <div v-reveal class="mt-5 -mx-4 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:px-0" @keydown="onKeydown">
        <div class="flex min-w-max gap-2" role="group" aria-label="Galeri konsep kampus cerdas">
          <button
            v-for="(concept, index) in futureConcepts"
            :key="concept.id"
            type="button"
            class="group w-[104px] shrink-0 text-left sm:w-[120px]"
            :aria-label="`Tampilkan konsep ${concept.title}`"
            :aria-current="active === index ? 'true' : undefined"
            @click="select(index)"
          >
            <span
              class="block overflow-hidden rounded-lg border bg-white transition duration-hover ease-unu"
              :class="active === index ? 'border-unu-green ring-2 ring-unu-green/20' : 'border-line-warm group-hover:border-charcoal/25'"
            >
              <img
                :src="thumbSrc(concept.image)"
                alt=""
                :width="concept.width"
                :height="concept.height"
                class="h-[62px] w-full object-cover object-top sm:h-[72px]"
                loading="eager"
                decoding="async"
              />
            </span>
            <span class="mt-1.5 block truncate text-[10px] font-medium leading-4" :class="active === index ? 'text-charcoal' : 'text-slate-500'">{{ concept.title }}</span>
          </button>
        </div>
      </div>

      <div class="mt-6 flex flex-col gap-2 border-t border-line-warm pt-4 text-[11px] leading-5 text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p class="max-w-2xl">{{ conceptsNote }}</p>
        <NuxtLink to="/ekosistem-digital" class="inline-flex shrink-0 items-center gap-1.5 font-semibold text-charcoal transition hover:text-unu-green">
          Lihat ekosistem yang sudah berjalan
          <ArrowRight :size="13" aria-hidden="true" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
