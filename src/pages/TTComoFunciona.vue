<template>
  <div>
    <div class="page-header">
      <v-container style="max-width:1200px">
        <div class="page-label">Como funciona</div>
        <h1 class="page-title">Do briefing da carga<br>à entrega confirmada.</h1>
        <p class="page-sub">Cinco passos simples — do primeiro contato à entrega confirmada, com acompanhamento em cada etapa do processo.</p>
      </v-container>
    </div>

    <section style="padding:48px 16px; background:#fff">
      <v-container style="max-width:1200px">
        <div class="steps-grid">
          <div class="step-card hover-lift" v-for="(step, i) in steps" :key="i" v-animate :style="{ transitionDelay: (i * 0.12) + 's' }">
            <div class="step-connector" v-if="i < steps.length - 1"></div>
            <div class="step-num">{{ String(i+1).padStart(2,'0') }}</div>
            <div class="step-icon-wrap"><v-icon size="20" color="#0EA271">{{ step.icon }}</v-icon></div>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-desc">{{ step.desc }}</p>
          </div>
        </div>
      </v-container>
    </section>

    <section style="padding:40px 16px 56px; background:var(--c-gray-light)">
      <v-container style="max-width:900px">
        <div class="about-card" v-animate>
          <div class="section-label">Atendimento dedicado</div>
          <h2 class="about-title">Você foca no negócio,<br>nós cuidamos do frete</h2>
          <p class="about-text">A Transportadora Rápida Total não é uma transportadora — somos um agenciador especializado. Isso significa liberdade para escolher, em cada operação, a transportadora com o melhor custo e prazo para a sua carga.</p>
          <p class="about-text" style="color:var(--c-gray-text)">Indústrias e distribuidores que trabalham com a gente ganham tempo, reduzem custos de frete e têm mais previsibilidade na operação logística — sem precisar negociar com várias transportadoras.</p>
          <router-link to="/solicitar" class="btn-cta">
            Cotar meu frete
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </router-link>
        </div>
      </v-container>
    </section>
  </div>
</template>

<script setup>
const steps = [
  { icon: 'mdi-clipboard-text-outline', title: 'Você descreve a carga', desc: 'Preencha o formulário com origem, destino, tipo de carga, peso, volume e prazo desejado. Leva menos de dois minutos.' },
  { icon: 'mdi-routes', title: 'Agenciamos a transportadora ideal', desc: 'Selecionamos, na nossa rede de transportadoras validadas, a opção com melhor custo e prazo para a sua rota.' },
  { icon: 'mdi-clock-fast', title: 'Proposta enviada em até 4 horas', desc: 'Você recebe uma proposta com transportadora, prazo e valor — sem taxas ocultas e sem compromisso.' },
  { icon: 'mdi-clipboard-check-outline', title: 'Coordenamos o embarque', desc: 'Alinhamos coleta, documentação (CT-e) e agendamento entre você e a transportadora escolhida.' },
  { icon: 'mdi-map-marker-path', title: 'Rastreamento até a entrega', desc: 'Acompanhamos a carga do embarque até a confirmação de entrega, com um único ponto de contato.' },
]
</script>

<style scoped>
.page-header { background: var(--gradient-dark); padding: 36px 16px 28px; }
.page-label { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--c-green); margin-bottom: 8px; }
.page-title { font-size: clamp(24px,3.5vw,48px); font-weight: 800; color: #fff; letter-spacing: -0.03em; margin-bottom: 6px; }
.page-sub { font-size: 14px; color: rgba(255,255,255,0.55); line-height: 1.5; max-width: 560px; }

.steps-grid { display: grid; grid-template-columns: repeat(5,1fr); gap: 32px; position: relative; }
.step-card { position: relative; padding: 28px 20px; border: 1px solid var(--c-border); border-radius: 12px; background: #fff; transition: all 0.3s; }
.step-card:hover { background: var(--c-gray-light); }
.step-connector { position: absolute; top: 48px; right: -28px; width: 24px; height: 24px; background: var(--c-green); border-radius: 50%; z-index: 2; display: flex; align-items: center; justify-content: center; }
.step-connector::after { content: '→'; color: #fff; font-size: 12px; font-weight: 700; }
.step-num { font-size: 36px; font-weight: 900; color: var(--c-border); letter-spacing: -0.04em; line-height: 1; margin-bottom: 14px; }
.step-icon-wrap { width: 40px; height: 40px; background: var(--c-badge-bg); border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 14px; }
.step-title { font-size: 15px; font-weight: 700; color: var(--c-blue-dark); margin-bottom: 8px; }
.step-desc { font-size: 13px; color: var(--c-gray-text); line-height: 1.65; }

.about-card { background: #fff; border-radius: 20px; padding: 40px; border: 1px solid var(--c-border); }
.section-label { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--c-green); margin-bottom: 12px; }
.about-title { font-size: clamp(22px,2.5vw,32px); font-weight: 800; color: var(--c-blue-dark); letter-spacing: -0.02em; margin-bottom: 16px; line-height: 1.15; }
.about-text { font-size: 15px; color: var(--c-gray-text); line-height: 1.7; margin-bottom: 12px; }
.btn-cta { display: inline-flex; align-items: center; gap: 8px; background: var(--c-green); color: #fff; font-size: 14px; font-weight: 600; padding: 12px 24px; border-radius: 10px; text-decoration: none; margin-top: 24px; transition: all 0.2s; }
.btn-cta:hover { background: var(--c-green-dark); transform: translateY(-2px); }

@media (max-width: 768px) {
  .steps-grid { grid-template-columns: 1fr 1fr; gap: 16px; }
  .step-connector { display: none; }
}
@media (max-width: 480px) {
  .steps-grid { grid-template-columns: 1fr; }
}
</style>
