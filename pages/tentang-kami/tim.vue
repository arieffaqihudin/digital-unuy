<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import type { TeamMemberDTO } from '~/shared/types'

interface TeamResponse {
  groups: { id: string; name: string; slug: string; order: number; members: TeamMemberDTO[] }[]
  ungrouped: TeamMemberDTO[]
  total: number
}

const { data, pending } = await useAsyncData<TeamResponse>('team-page', () => $fetch('/api/team'))
const allMembers = computed(() => [
  ...(data.value?.groups || []).flatMap((group) => group.members),
  ...(data.value?.ungrouped || [])
])

usePageSeo({
  title: 'Tim Transformasi Digital UNU Yogyakarta | Profil Tim',
  description:
    'Kenali tim di balik pengembangan produk, layanan, dan ekosistem digital Universitas Nahdlatul Ulama Yogyakarta.',
  breadcrumbs: [{ name: 'Beranda', to: '/' }, { name: 'Tim Kami', to: '/tentang-kami/tim' }]
})
</script>

<template>
  <div>
    <PublicPageHeader
      eyebrow="Tentang Kami"
      title="Tim Transformasi Digital"
      description="Anggota yang mendukung pengembangan layanan, tata kelola, dan ekosistem digital universitas."
      :breadcrumbs="[{ label: 'Beranda', to: '/' }, { label: 'Tentang Kami', to: '/tentang' }, { label: 'Tim Kami' }]"
    >
      <template #aside>
        <p class="text-[13px] text-slate-500">{{ data?.total || 0 }} anggota tim</p>
      </template>
    </PublicPageHeader>

    <section class="section-space bg-soft-white">
      <div class="page-shell">
        <div v-if="pending" class="grid grid-cols-1 gap-x-4 gap-y-8 min-[360px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <div v-for="index in 8" :key="index">
            <div class="skeleton aspect-[3/4] rounded-xl" />
            <div class="skeleton mt-4 h-5 w-3/4 rounded" />
            <div class="skeleton mt-2 h-4 w-1/2 rounded" />
          </div>
        </div>

        <EmptyState
          v-else-if="!allMembers.length"
          title="Belum ada anggota tim yang dipublikasikan"
          description="Data anggota tim akan ditampilkan setelah dipublikasikan."
        />

        <template v-else>
          <section v-for="group in data?.groups" :key="group.id" class="mb-14 last:mb-0">
            <div class="mb-6 flex items-end justify-between gap-4 border-b border-line-warm pb-3">
              <h2 class="display-3">{{ group.name }}</h2>
              <span class="text-[12px] tabular-nums text-slate-400">{{ group.members.length }} anggota</span>
            </div>
            <div class="grid grid-cols-1 gap-x-4 gap-y-8 min-[360px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <TeamMemberCard v-for="member in group.members" :key="member.id" :member="member" />
            </div>
          </section>

          <section v-if="data?.ungrouped.length">
            <div v-if="data?.groups.length" class="mb-6 flex items-end justify-between gap-4 border-b border-line-warm pb-3">
              <h2 class="display-3">Anggota</h2>
              <span class="text-[12px] tabular-nums text-slate-400">{{ data.ungrouped.length }} anggota</span>
            </div>
            <div class="grid grid-cols-1 gap-x-4 gap-y-8 min-[360px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <TeamMemberCard v-for="member in data.ungrouped" :key="member.id" :member="member" />
            </div>
          </section>
        </template>
      </div>
    </section>

    <section class="bg-charcoal text-white" aria-labelledby="team-cta-title">
      <div class="page-shell py-14 sm:py-16 lg:py-20">
        <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div v-reveal>
            <p class="eyebrow-editorial !text-sage">Berkolaborasi</p>
            <h2 id="team-cta-title" class="mt-4 max-w-2xl text-[2rem] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[2.5rem]">
              Punya tantangan yang perlu dipecahkan bersama?
            </h2>
            <p class="mt-4 max-w-xl text-[16px] leading-[1.65] text-white/65">
              Tim kami bekerja lintas peran—dari memahami proses hingga merawat produk yang digunakan sehari-hari.
            </p>
          </div>
          <AppButton to="/layanan" size="lg">
            Ajukan Layanan
            <template #right><ArrowRight :size="16" aria-hidden="true" /></template>
          </AppButton>
        </div>
      </div>
    </section>
  </div>
</template>
