<template>
  <div>
    <TTHero />

    <!-- BARRA DE CREDIBILIDADE / CARROSSEL -->
    <div class="trust-bar">
      <div class="trust-track">
        <div class="trust-item" v-for="(t, i) in trustLoop" :key="t.label + '-' + i">
          <v-icon size="18" color="#0EA271">{{ t.icon }}</v-icon>
          <span>{{ t.label }}</span>
        </div>
      </div>
    </div>

    <!-- SERVIÇOS -->
    <section class="section-services">
      <v-container style="max-width:1280px">
        <div class="services-layout">

          <div class="services-header" v-animate>
            <div class="section-eyebrow">O que fazemos</div>
            <h2 class="section-heading">Qualquer carga.<br>Qualquer rota.</h2>
            <p class="section-body">Agenciamos fretes para indústrias e distribuidores em todo o Brasil — selecionamos a transportadora certa para cada tipo de carga e cada rota, sem você precisar negociar.</p>
            <a href="#cotacao" class="btn-solid">Cotar frete →</a>
          </div>

          <div class="services-cards">
            <div class="service-item hover-lift" v-for="(s, i) in servicos" :key="s.title" v-animate :style="{ transitionDelay: (i * 0.06) + 's' }">
              <div class="service-num">{{ s.num }}</div>
              <div class="service-content">
                <div class="service-icon"><v-icon size="20" color="#0EA271">{{ s.icon }}</v-icon></div>
                <div class="service-title">{{ s.title }}</div>
                <div class="service-desc">{{ s.desc }}</div>
              </div>
            </div>
          </div>

        </div>
      </v-container>
    </section>

    <!-- FORMULÁRIO DE COTAÇÃO -->
    <CotacaoFormSection />

    <!-- POR QUE A TRANSPORTADORA RÁPIDA TOTAL -->
    <section class="section-diff">
      <v-container style="max-width:1280px">
        <div class="diff-layout">

          <div class="diff-visual" v-animate>
            <div class="diff-big-num" v-countup>10.000+</div>
            <div class="diff-big-label">fretes agenciados</div>
            <div class="diff-stats">
              <div class="diff-stat" v-for="n in numeros" :key="n.label">
                <div class="diff-stat-value" v-countup>{{ n.value }}</div>
                <div class="diff-stat-label">{{ n.label }}</div>
              </div>
            </div>
          </div>

          <div class="diff-content">
            <div class="section-eyebrow">Por que a Transportadora Rápida Total</div>
            <h2 class="section-heading">Uma rede. Qualquer rota.<br>O melhor preço.</h2>
            <p class="section-body">Nossa rede de transportadoras parceiras cobre todo o Brasil — e nosso volume de operações nos garante condições comerciais que você não conseguiria negociando diretamente.</p>
            <div class="diff-items">
              <div class="diff-item" v-for="(d, i) in diferenciais" :key="d.title" v-animate :style="{ transitionDelay: (i * 0.08) + 's' }">
                <div class="diff-check"><v-icon size="14" color="#0EA271">mdi-check</v-icon></div>
                <div>
                  <div class="diff-item-title">{{ d.title }}</div>
                  <div class="diff-item-desc">{{ d.desc }}</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </v-container>
    </section>

    <!-- CTA FINAL -->
    <section class="section-rede">
      <v-container style="max-width:1280px">
        <div class="rede-layout">

          <div class="rede-left" v-animate>
            <div class="section-eyebrow">Fale com a gente</div>
            <h2 class="section-heading">Sua operação logística<br>mais simples e mais barata.</h2>
            <p class="section-body">Fale com a Transportadora Rápida Total e descubra como agenciar fretes com condições que você não conseguiria negociando diretamente com as transportadoras.</p>
            <router-link to="/solicitar" class="btn-solid mt-4 btn-pulse" style="display:inline-flex">
              Cotar meu frete agora →
            </router-link>
            <div class="selos-row">
              <span>Proposta em até 4 horas</span>
              <span class="selo-dot">·</span>
              <span>Cobertura nacional</span>
              <span class="selo-dot">·</span>
              <span>Transportadoras validadas</span>
              <span class="selo-dot">·</span>
              <span>Sem taxas ocultas</span>
            </div>
          </div>

          <div class="rede-right">
            <div
              class="rede-card hover-lift"
              v-for="(r, i) in destaques"
              :key="r.title"
              :class="{ 'rede-card-active': i === activeIndex }"
              v-animate
              :style="{ transitionDelay: (i * 0.06) + 's' }"
            >
              <div class="rede-icon">
                <v-icon size="22" color="#0EA271">{{ r.icon }}</v-icon>
              </div>
              <div class="rede-content">
                <div class="rede-title">{{ r.title }}</div>
                <div class="rede-desc">{{ r.desc }}</div>
              </div>
            </div>
          </div>

        </div>
      </v-container>
    </section>

  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import TTHero from "@/components/TTHero.vue"
import CotacaoFormSection from "@/components/CotacaoFormSection.vue"

const trust = [
  { icon: 'mdi-map-marker-radius-outline', label: 'Cobertura nacional' },
  { icon: 'mdi-clock-fast', label: 'Proposta em até 4 horas úteis' },
  { icon: 'mdi-truck-check-outline', label: 'Transportadoras validadas' },
  { icon: 'mdi-cash-check', label: 'Sem taxas ocultas' },
  { icon: 'mdi-domain', label: 'Agenciamento B2B' },
  { icon: 'mdi-map-marker-outline', label: 'Tanguá, RJ' },
  { icon: 'mdi-file-certificate-outline', label: 'CNPJ 48.014.378/0001-70' },
]
const trustLoop = [...trust, ...trust]

const servicos = [
  { num:'01', icon:'mdi-map-marker-distance', title:'Frete Interestadual', desc:'Cargas entre estados com a melhor transportadora disponível para cada rota — negociamos as condições pelo cliente.' },
  { num:'02', icon:'mdi-lightning-bolt-outline', title:'Entrega Rápida B2B', desc:'Cargas urgentes com prazo crítico entre empresas — acionamos operadores especializados em entrega expressa.' },
  { num:'03', icon:'mdi-snowflake', title:'Carga Especializada', desc:'Refrigerada, frágil, perigosa ou de grande volume — transportadoras homologadas para cada tipo de carga.' },
  { num:'04', icon:'mdi-map-marker-radius', title:'Distribuição Regional', desc:'Rotas fixas para distribuidores com contrato de agenciamento mensal — previsibilidade de custo e prazo.' },
  { num:'05', icon:'mdi-earth', title:'Frete Internacional', desc:'Operações rodoviárias com Mercosul e América do Sul — agenciamento com documentação e desembaraço coordenados.' },
  { num:'06', icon:'mdi-flash-outline', title:'Frete Spot', desc:'Demandas avulsas e urgentes — cotamos e agenciamos no menor tempo possível para cargas sem programação prévia.' },
]

const numeros = [
  { value:'500+', label:'Clientes atendidos' },
  { value:'27', label:'Estados atendidos' },
  { value:'100%', label:'Operação coordenada' },
]

const diferenciais = [
  { title:'Cobertura Nacional', desc:'Agenciamos fretes em qualquer rota do Brasil — intermunicipal, interestadual e internacional. Um único fornecedor para toda a sua demanda logística.' },
  { title:'Proposta em até 4 horas', desc:'Descreva a carga e receba uma proposta com transportadora selecionada, prazo e valor em até 4 horas úteis.' },
  { title:'Transportadoras validadas', desc:'Trabalhamos apenas com transportadoras que já comprovaram qualidade, segurança e pontualidade em operações reais.' },
  { title:'Rastreamento ativo', desc:'Acompanhamos a carga do embarque até a entrega confirmada — você tem um único ponto de contato durante todo o processo.' },
  { title:'Documentação coordenada', desc:'Coordenamos emissão de CT-e, agendamento de coleta e alinhamento entre cliente e transportadora sem você precisar se envolver.' },
  { title:'Sem surpresas no valor', desc:'O valor agenciado é o valor cobrado — sem taxas ocultas ou reajustes depois da aprovação da proposta.' },
]

const destaques = [
  { icon:'mdi-map-marker-radius', title:'Cobertura Nacional', desc:'Intermunicipal, interestadual e internacional.' },
  { icon:'mdi-clock-fast', title:'Proposta em até 4h', desc:'Transportadora, prazo e valor em poucas horas.' },
  { icon:'mdi-check-decagram', title:'Transportadoras validadas', desc:'Rede de parceiros com histórico comprovado.' },
  { icon:'mdi-cash-check', title:'Sem taxas ocultas', desc:'O valor agenciado é o valor cobrado.' },
  { icon:'mdi-domain', title:'Agenciamento B2B', desc:'Foco em indústrias e distribuidores.' },
  { icon:'mdi-map-marker', title:'Sede em Tanguá, RJ', desc:'CNPJ 48.014.378/0001-70.' },
]

const activeIndex = ref(0)
let carouselTimer = null
onMounted(() => {
  carouselTimer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % destaques.length
  }, 3000)
})
onUnmounted(() => clearInterval(carouselTimer))
</script>

<style scoped>
/* TRUST BAR / CARROSSEL */
.trust-bar { background: var(--c-blue-medium); border-bottom: 1px solid rgba(255,255,255,0.08); padding: 14px 0; overflow: hidden; }
.trust-track { display: flex; align-items: center; gap: 48px; width: max-content; animation: marquee-scroll 32s linear infinite; }
.trust-bar:hover .trust-track { animation-play-state: paused; }
.trust-item { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.75); letter-spacing: 0.02em; white-space: nowrap; }

/* EYEBROW / HEADINGS */
.section-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: var(--c-green); margin-bottom: 14px; }
.section-heading { font-size: clamp(28px,3vw,44px); font-weight: 900; color: var(--c-blue-dark); letter-spacing: -0.03em; line-height: 1.08; margin-bottom: 16px; }
.section-body { font-size: 15px; color: var(--c-gray-text); line-height: 1.75; }

/* SERVICES */
.section-services { padding: 48px 16px; background: #fff; }
.services-layout { display: grid; grid-template-columns: 300px 1fr; gap: 48px; align-items: start; }
.services-header { position: sticky; top: 100px; }
.services-header .section-body { margin-bottom: 28px; }

.btn-solid { display: inline-flex; align-items: center; background: var(--c-blue-dark); color: #fff; font-size: 14px; font-weight: 700; padding: 12px 24px; border-radius: 4px; text-decoration: none; transition: all 0.2s; letter-spacing: 0.02em; }
.btn-solid:hover { background: var(--c-green-dark); }

.services-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 0; border: 1px solid var(--c-border); border-radius: 12px; overflow: hidden; }
.service-item { padding: 32px 28px; border-right: 1px solid var(--c-border); border-bottom: 1px solid var(--c-border); position: relative; transition: all 0.25s; }
.service-item:nth-child(2n) { border-right: none; }
.service-item:nth-last-child(-n+2) { border-bottom: none; }
.service-item:hover { background: var(--c-gray-light); }
.service-item:hover .service-num { color: rgba(14,162,113,0.15); }
.service-num { font-size: 52px; font-weight: 900; color: #F5F5F5; letter-spacing: -0.05em; line-height: 1; position: absolute; top: 16px; right: 20px; }
.service-icon { width: 40px; height: 40px; background: var(--c-badge-bg); border-radius: 10px; display: flex; align-items: center; justify-content: center; margin-bottom: 14px; }
.service-title { font-size: 15px; font-weight: 700; color: var(--c-blue-dark); margin-bottom: 8px; }
.service-desc { font-size: 13px; color: var(--c-gray-text); line-height: 1.6; }

/* POR QUE A TRANSPORTADORA RÁPIDA TOTAL */
.section-diff { padding: 48px 16px; background: var(--c-gray-light); }
.diff-layout { display: grid; grid-template-columns: 1fr 1.3fr; gap: 80px; align-items: start; }
.diff-visual { background: var(--c-blue-dark); border-radius: 16px; padding: 48px 40px; position: sticky; top: 100px; }
.diff-big-num { font-size: 80px; font-weight: 900; color: var(--c-green); letter-spacing: -0.05em; line-height: 1; }
.diff-big-label { font-size: 18px; font-weight: 600; color: rgba(255,255,255,0.7); line-height: 1.4; margin-bottom: 40px; }
.diff-stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; padding-top: 32px; border-top: 1px solid rgba(255,255,255,0.1); }
.diff-stat-value { font-size: 28px; font-weight: 900; color: #fff; letter-spacing: -0.03em; }
.diff-stat-label { font-size: 10px; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 0.08em; margin-top: 4px; }

.diff-content .section-body { margin-bottom: 36px; }
.diff-items { display: flex; flex-direction: column; gap: 20px; }
.diff-item { display: flex; align-items: flex-start; gap: 14px; }
.diff-check { width: 28px; height: 28px; background: var(--c-badge-bg); border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px; }
.diff-item-title { font-size: 15px; font-weight: 700; color: var(--c-blue-dark); margin-bottom: 3px; }
.diff-item-desc { font-size: 13px; color: var(--c-gray-text); line-height: 1.5; }

/* CTA FINAL */
.section-rede { padding: 48px 16px; background: #fff; }
.rede-layout { display: grid; grid-template-columns: 1fr 1.4fr; gap: 48px; align-items: start; }
.rede-left .section-body { margin-bottom: 8px; }
.rede-right { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.rede-card { border: 1px solid var(--c-border); border-radius: 12px; padding: 24px 20px; display: flex; align-items: flex-start; gap: 14px; transition: all 0.3s; }
.rede-card:hover { border-color: var(--c-green); }
.rede-card-active { border-color: var(--c-green); box-shadow: 0 12px 32px rgba(14,162,113,0.12); transform: translateY(-2px); }
.rede-icon { width: 44px; height: 44px; background: var(--c-badge-bg); border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.rede-title { font-size: 14px; font-weight: 700; color: var(--c-blue-dark); margin-bottom: 6px; }
.rede-desc { font-size: 12px; color: var(--c-gray-text); line-height: 1.6; }

.selos-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 20px; font-size: 12px; font-weight: 600; color: var(--c-gray-text); }
.selo-dot { color: var(--c-green); font-weight: 900; }

@media (max-width: 1024px) { .rede-layout { grid-template-columns: 1fr; } }
@media (max-width: 600px) { .rede-right { grid-template-columns: 1fr; } }

@media (max-width: 1024px) {
  .services-layout { grid-template-columns: 1fr; }
  .services-header { position: static; }
  .diff-layout { grid-template-columns: 1fr; }
  .diff-visual { position: static; }
}
@media (max-width: 768px) {
  .section-services,.section-diff,.section-rede { padding: 56px 16px; }
  .services-cards { grid-template-columns: 1fr; }
}
</style>
