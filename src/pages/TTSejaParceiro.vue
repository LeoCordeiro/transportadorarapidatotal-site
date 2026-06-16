<template>
  <div>
    <div class="page-header">
      <v-container style="max-width:1200px">
        <div class="page-label">Para transportadoras</div>
        <h1 class="page-title">Seja um parceiro<br>Transportadora Rápida Total</h1>
        <p class="page-sub">Receba demandas de frete de empresas B2B em todo o Brasil</p>
      </v-container>
    </div>

    <section style="padding:40px 16px; background:#fff">
      <v-container style="max-width:1200px">
        <div class="partner-grid">

          <div v-animate>
            <div class="section-label">Vantagens</div>
            <h2 class="section-title">Por que ser parceiro<br>da Transportadora Rápida Total?</h2>
            <div class="benefits-list">
              <div class="benefit-item" v-for="item in beneficios" :key="item">
                <div class="benefit-check"><v-icon size="14" color="#0EA271">mdi-check</v-icon></div>
                <span>{{ item }}</span>
              </div>
            </div>
          </div>

          <div class="form-card" v-if="!enviado" v-animate>
            <div class="form-header">
              <h3 class="form-title">Cadastro de transportadora</h3>
              <p class="form-sub">Preencha e entraremos em contato</p>
            </div>
            <div class="form-fields">
              <v-text-field v-model="nome" label="Nome ou razão social" variant="outlined" density="comfortable" color="#0EA271" prepend-inner-icon="mdi-domain" />
              <v-text-field v-model="whatsapp" label="WhatsApp para contato" variant="outlined" density="comfortable" color="#0EA271" prepend-inner-icon="mdi-whatsapp" placeholder="(00) 00000-0000" @input="mascaraTelefone" maxlength="15" />
              <v-select v-model="tipoVeiculo" :items="tiposVeiculo" label="Tipo de veículo" variant="outlined" density="comfortable" color="#0EA271" />
              <v-select v-model="atuacao" :items="atuacoes" label="Área de atuação" variant="outlined" density="comfortable" color="#0EA271" />
              <v-textarea v-model="descricao" label="Fale mais sobre sua transportadora" variant="outlined" rows="3" color="#0EA271" />
            </div>
            <a :href="whatsappLink" target="_blank" class="btn-submit btn-pulse" @click="confirmarEnvio">
              <v-icon size="18">mdi-whatsapp</v-icon>
              Quero ser parceiro
            </a>
            <p class="form-note">Cadastro rápido · Sem burocracia · Resposta ágil</p>
          </div>

          <div class="success-card" v-else v-animate>
            <div class="success-icon"><v-icon size="48" color="#0EA271">mdi-check-circle</v-icon></div>
            <h3 class="success-title">Cadastro enviado!</h3>
            <p class="success-text">Recebemos seu cadastro. Nossa equipe vai analisar e entrar em contato pelo WhatsApp para dar continuidade à parceria.</p>
            <div class="success-info">
              <v-icon size="16" color="#0EA271" class="mr-2">mdi-clock-outline</v-icon>
              Retorno em: <strong>até 24 horas</strong>
            </div>
            <button class="btn-novo" @click="novoCadastro">Fazer novo cadastro</button>
          </div>

        </div>
      </v-container>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const nome = ref(''); const whatsapp = ref(''); const tipoVeiculo = ref(''); const atuacao = ref(''); const descricao = ref('')
const enviado = ref(false)

function mascaraTelefone() {
  let v = whatsapp.value.replace(/\D/g,'').slice(0,11)
  if (v.length <= 10) v = v.replace(/^(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3')
  else v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/,'($1) $2-$3')
  whatsapp.value = v
}
function confirmarEnvio() { setTimeout(() => { enviado.value = true }, 500) }
function novoCadastro() { nome.value=''; whatsapp.value=''; tipoVeiculo.value=''; atuacao.value=''; descricao.value=''; enviado.value=false }

const beneficios = [
  'Acesso a demandas reais de empresas B2B',
  'Cargas intermunicipais, interestaduais e internacionais',
  'Operações recorrentes com clientes fixos',
  'Sem mensalidade — modelo por resultado',
  'Pagamento ágil e processo transparente',
  'Suporte da equipe Transportadora Rápida Total em cada operação',
]
const tiposVeiculo = [
  { title: 'Utilitário / Van', value: 'Utilitário / Van' },
  { title: 'Caminhão 3/4', value: 'Caminhão 3/4' },
  { title: 'Toco', value: 'Toco' },
  { title: 'Truck', value: 'Truck' },
  { title: 'Carreta (bitruck)', value: 'Carreta (bitruck)' },
  { title: 'Carreta LS', value: 'Carreta LS' },
  { title: 'Refrigerado', value: 'Refrigerado' },
  { title: 'Outro', value: 'Outro' },
]
const atuacoes = [
  { title: 'Tanguá / Região dos Lagos (RJ)', value: 'Tanguá / Região dos Lagos' },
  { title: 'Todo o estado do Rio de Janeiro', value: 'Rio de Janeiro' },
  { title: 'Sudeste', value: 'Sudeste' },
  { title: 'Sul e Sudeste', value: 'Sul e Sudeste' },
  { title: 'Todo o Brasil', value: 'Todo o Brasil' },
]
const whatsappLink = 'https://wa.me/5511924477851?text=Olá%2C%20tenho%20interesse%20em%20ser%20transportadora%20parceira%20da%20Transportadora%20Rápida%20Total!'
</script>

<style scoped>
.page-header { background: var(--gradient-dark); padding: 36px 16px 28px; }
.page-label { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--c-green); margin-bottom: 8px; }
.page-title { font-size: clamp(24px,3.5vw,48px); font-weight: 800; color: #fff; letter-spacing: -0.03em; margin-bottom: 6px; line-height: 1.05; }
.page-sub { font-size: 14px; color: rgba(255,255,255,0.55); line-height: 1.5; }
.section-label { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--c-green); margin-bottom: 16px; }
.section-title { font-size: clamp(22px,3vw,34px); font-weight: 800; color: var(--c-blue-dark); letter-spacing: -0.02em; margin-bottom: 32px; line-height: 1.1; }
.partner-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }
.benefits-list { display: flex; flex-direction: column; gap: 14px; }
.benefit-item { display: flex; align-items: center; gap: 12px; font-size: 15px; color: var(--c-gray-text); }
.benefit-check { width: 28px; height: 28px; background: var(--c-badge-bg); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.form-card { background: var(--c-gray-light); border-radius: 20px; padding: 36px; }
.form-header { margin-bottom: 24px; }
.form-title { font-size: 20px; font-weight: 700; color: var(--c-blue-dark); margin-bottom: 4px; }
.form-sub { font-size: 13px; color: var(--c-gray-text); }
.form-fields { display: flex; flex-direction: column; gap: 4px; margin-bottom: 8px; }
.btn-submit { display: flex; align-items: center; justify-content: center; gap: 10px; background: var(--c-green); color: #fff; font-size: 15px; font-weight: 600; padding: 14px; border-radius: 10px; text-decoration: none; transition: all 0.2s; }
.btn-submit:hover { background: var(--c-green-dark); }
.form-note { text-align: center; font-size: 12px; color: var(--c-gray-text); margin-top: 14px; }
.success-card { background: var(--c-gray-light); border-radius: 20px; padding: 48px 32px; text-align: center; }
.success-icon { margin-bottom: 16px; }
.success-title { font-size: 22px; font-weight: 800; color: var(--c-blue-dark); margin-bottom: 12px; }
.success-text { font-size: 14px; color: var(--c-gray-text); line-height: 1.7; max-width: 380px; margin: 0 auto 18px; }
.success-info { display: inline-flex; align-items: center; background: var(--c-badge-bg); border-radius: 100px; padding: 8px 18px; font-size: 13px; color: var(--c-gray-text); margin-bottom: 24px; }
.success-info strong { color: var(--c-green-dark); margin-left: 4px; }
.btn-novo { background: transparent; border: 2px solid var(--c-blue-dark); color: var(--c-blue-dark); font-size: 14px; font-weight: 600; padding: 10px 24px; border-radius: 10px; cursor: pointer; transition: all 0.2s; }
.btn-novo:hover { background: var(--c-blue-dark); color: #fff; }
@media (max-width: 900px) { .partner-grid { grid-template-columns: 1fr; gap: 40px; } }
</style>
