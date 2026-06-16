<template>
  <div>
    <div class="page-header">
      <v-container style="max-width:1200px">
        <div class="page-label">Quem somos</div>
        <h1 class="page-title">Sobre a Transportadora Rápida Total</h1>
        <p class="page-sub">Agenciamento de fretes B2B com rede nacional, agilidade e transparência</p>
      </v-container>
    </div>

    <section class="section-white">
      <v-container style="max-width:1200px">
        <div class="historia-grid">
          <div v-animate>
            <div class="page-label" style="color:var(--c-green)">Nossa história</div>
            <h2 class="block-title">De Tanguá, RJ para<br>todo o Brasil</h2>
            <div class="timeline">
              <div class="timeline-item" v-for="item in timeline" :key="item.ano">
                <div class="timeline-ano">{{ item.ano }}</div>
                <div>
                  <div class="timeline-title">{{ item.title }}</div>
                  <div class="timeline-desc">{{ item.desc }}</div>
                </div>
              </div>
            </div>
          </div>
          <div v-animate>
            <p class="about-text">Fundada em <strong>dezembro de 2021</strong>, a Transportadora Rápida Total nasceu em Tanguá, RJ, com um objetivo claro: tornar o agenciamento de fretes B2B simples, rápido e transparente.</p>
            <p class="about-text">Indústrias e distribuidores perdem tempo e dinheiro negociando frete com dezenas de transportadoras. A Transportadora Rápida Total resolve isso: você descreve a carga, nós selecionamos a transportadora certa, negociamos e acompanhamos até a entrega.</p>
            <p class="about-text">Atuamos com cargas intermunicipais, interestaduais e internacionais em todo o Brasil, com foco em operações B2B que exigem confiabilidade e prazo.</p>
            <div class="stats-grid">
              <div class="stat-box" v-for="n in numeros" :key="n.value">
                <div class="stat-value" v-countup>{{ n.value }}</div>
                <div class="stat-label">{{ n.label }}</div>
              </div>
            </div>
          </div>
        </div>
      </v-container>
    </section>

    <section class="section-gray">
      <v-container style="max-width:1200px">
        <div class="text-center mb-10" v-animate>
          <div class="page-label" style="color:var(--c-green); text-align:center">Nossa essência</div>
          <h2 class="block-title" style="text-align:center">O que nos move</h2>
        </div>
        <div class="valores-grid">
          <div class="valor-card hover-lift" v-for="(v, i) in valores" :key="v.title" v-animate :style="{ transitionDelay: (i * 0.08) + 's' }">
            <div class="valor-icon"><v-icon size="24" color="#0EA271">{{ v.icon }}</v-icon></div>
            <h3 class="valor-title">{{ v.title }}</h3>
            <p class="valor-desc">{{ v.desc }}</p>
          </div>
        </div>
      </v-container>
    </section>

    <section class="section-dark-cta">
      <v-container style="max-width:900px; text-align:center" v-animate>
        <h2 class="cta-title">Pronto para simplificar<br>sua logística?</h2>
        <div class="cta-actions">
          <router-link to="/solicitar" class="btn-orange btn-pulse">Cotar meu frete</router-link>
          <router-link to="/parceiro" class="btn-outline-white">Quero ser parceiro</router-link>
        </div>
      </v-container>
    </section>
  </div>
</template>

<script setup>
const timeline = [
  { ano: '2021', title: 'Fundação', desc: 'A Transportadora Rápida Total é fundada em dezembro, com sede em Tanguá, RJ.' },
  { ano: '2022', title: 'Estruturação da rede', desc: 'Montamos nossa rede de transportadoras parceiras para cargas intermunicipais e interestaduais em todo o Brasil.' },
  { ano: '2023', title: 'Expansão B2B', desc: 'Passamos a atender indústrias e distribuidores em todo o território nacional, com operações recorrentes e cargas especializadas.' },
  { ano: '2024', title: 'Cobertura nacional', desc: 'Ampliamos a rede para cobrir os 27 estados e passamos a agenciar também operações de frete internacional.' },
]
const numeros = [
  { value: '10.000+', label: 'Fretes agenciados' },
  { value: '500+', label: 'Clientes atendidos' },
  { value: '27', label: 'Estados atendidos' },
  { value: '100%', label: 'Operação coordenada' },
]
const valores = [
  { icon: 'mdi-shield-check-outline', title: 'Transparência', desc: 'Proposta clara, sem taxas ocultas ou surpresas no processo.' },
  { icon: 'mdi-lightning-bolt-outline', title: 'Agilidade', desc: 'Resposta em até 4 horas úteis para qualquer demanda de frete corporativo.' },
  { icon: 'mdi-truck-check-outline', title: 'Confiabilidade', desc: 'Transportadoras validadas e rigorosamente selecionadas para garantir prazo e segurança.' },
  { icon: 'mdi-handshake-outline', title: 'Parceria', desc: 'Tratamos cada operação como se fosse nossa própria carga.' },
  { icon: 'mdi-map-marker-check-outline', title: 'Cobertura nacional', desc: 'Atendemos cargas intermunicipais, interestaduais e internacionais em todo o Brasil.' },
  { icon: 'mdi-chart-line', title: 'Resultado', desc: 'Nosso sucesso é medido pela eficiência e economia gerada para nossos clientes.' },
]
</script>

<style scoped>
.page-header { background: var(--gradient-dark); padding: 36px 16px 28px; }
.page-label { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--c-green); margin-bottom: 8px; }
.page-title { font-size: clamp(28px,4vw,52px); font-weight: 800; color: #fff; letter-spacing: -0.03em; margin-bottom: 8px; line-height: 1.05; }
.page-sub { font-size: 15px; color: rgba(255,255,255,0.55); line-height: 1.6; }
.section-white { padding: 56px 16px; background: #fff; }
.section-gray { padding: 56px 16px; background: var(--c-gray-light); }
.section-dark-cta { padding: 64px 16px; background: var(--c-blue-dark); }
.block-title { font-size: clamp(24px,3vw,38px); font-weight: 800; color: var(--c-blue-dark); letter-spacing: -0.02em; margin-bottom: 36px; line-height: 1.1; }
.historia-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 64px; }
.timeline { display: flex; flex-direction: column; gap: 0; }
.timeline-item { display: grid; grid-template-columns: 52px 1fr; gap: 16px; padding-bottom: 28px; position: relative; }
.timeline-item:not(:last-child)::before { content: ''; position: absolute; left: 22px; top: 26px; bottom: 0; width: 1px; background: var(--c-border); }
.timeline-ano { font-size: 12px; font-weight: 800; color: var(--c-green); padding-top: 2px; }
.timeline-title { font-size: 14px; font-weight: 700; color: var(--c-blue-dark); margin-bottom: 4px; }
.timeline-desc { font-size: 13px; color: var(--c-gray-text); line-height: 1.6; }
.about-text { font-size: 15px; color: var(--c-gray-text); line-height: 1.8; margin-bottom: 16px; }
.about-text strong { color: var(--c-blue-dark); }
.stats-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; margin-top: 32px; padding-top: 32px; border-top: 1px solid var(--c-border); }
.stat-box { text-align: center; padding: 18px 10px; background: var(--c-gray-light); border-radius: 12px; }
.stat-value { font-size: 24px; font-weight: 900; color: var(--c-blue-dark); letter-spacing: -0.03em; }
.stat-box:first-child .stat-value { color: var(--c-green); }
.stat-label { font-size: 10px; color: var(--c-gray-text); text-transform: uppercase; letter-spacing: 0.07em; margin-top: 4px; }
.valores-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
.valor-card { background: #fff; border: 1px solid var(--c-border); border-radius: 16px; padding: 28px; transition: all 0.25s; }
.valor-card:hover { border-color: var(--c-green); }
.valor-icon { width: 44px; height: 44px; background: var(--c-badge-bg); border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
.valor-title { font-size: 16px; font-weight: 700; color: var(--c-blue-dark); margin-bottom: 8px; }
.valor-desc { font-size: 13px; color: var(--c-gray-text); line-height: 1.6; }
.cta-title { font-size: clamp(24px,3.5vw,40px); font-weight: 800; color: #fff; letter-spacing: -0.02em; line-height: 1.15; margin-bottom: 36px; }
.cta-actions { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
.btn-orange { display: inline-flex; align-items: center; background: var(--c-green); color: #fff; font-size: 15px; font-weight: 600; padding: 14px 28px; border-radius: 10px; text-decoration: none; transition: all 0.2s; }
.btn-orange:hover { background: var(--c-green-dark); transform: translateY(-2px); }
.btn-outline-white { display: inline-flex; align-items: center; border: 1px solid rgba(255,255,255,0.3); color: rgba(255,255,255,0.8); font-size: 15px; font-weight: 500; padding: 14px 28px; border-radius: 10px; text-decoration: none; transition: all 0.2s; }
.btn-outline-white:hover { border-color: #fff; color: #fff; }
@media (max-width: 960px) { .historia-grid { grid-template-columns: 1fr; gap: 40px; } .valores-grid { grid-template-columns: 1fr 1fr; } .stats-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 600px) { .valores-grid { grid-template-columns: 1fr; } }
</style>
