<template>
  <section id="cotacao" class="section-cotacao">
    <v-container style="max-width:1280px">

      <div class="cotacao-intro" v-animate>
        <div class="section-eyebrow">Cotação online</div>
        <h2 class="section-heading">Cotar frete agora —<br>sem compromisso.</h2>
        <p class="section-body">Preencha os dados da sua carga e receba uma proposta de agenciamento em até 4 horas úteis.</p>
      </div>

      <div class="cotacao-card" v-animate>

        <form v-if="!enviado" class="cotacao-grid" @submit.prevent="enviar">

          <div class="field">
            <label for="cf-origem">Cidade de origem</label>
            <input id="cf-origem" v-model="form.origem" type="text" required />
          </div>

          <div class="field">
            <label for="cf-destino">Cidade de destino</label>
            <input id="cf-destino" v-model="form.destino" type="text" required />
          </div>

          <div class="field">
            <label for="cf-tipo">Tipo de carga</label>
            <select id="cf-tipo" v-model="form.tipoCarga" required>
              <option value="" disabled>Selecione</option>
              <option v-for="t in tiposCarga" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>

          <div class="field">
            <label for="cf-prazo">Prazo desejado</label>
            <select id="cf-prazo" v-model="form.prazo" required>
              <option value="" disabled>Selecione</option>
              <option v-for="p in prazos" :key="p" :value="p">{{ p }}</option>
            </select>
          </div>

          <div class="field">
            <label for="cf-peso">Peso estimado (kg)</label>
            <input id="cf-peso" v-model="form.peso" type="number" min="0" />
          </div>

          <div class="field">
            <label for="cf-volume">Volume estimado (m³)</label>
            <input id="cf-volume" v-model="form.volume" type="number" min="0" step="0.01" />
          </div>

          <div class="field">
            <label for="cf-nome">Nome completo</label>
            <input id="cf-nome" v-model="form.nome" type="text" required />
          </div>

          <div class="field">
            <label for="cf-empresa">Empresa</label>
            <input id="cf-empresa" v-model="form.empresa" type="text" required />
          </div>

          <div class="field">
            <label for="cf-whatsapp">WhatsApp</label>
            <input id="cf-whatsapp" v-model="form.whatsapp" type="text" placeholder="(XX) 9XXXX-XXXX" maxlength="15" required @input="mascararTelefone" />
          </div>

          <div class="field">
            <label for="cf-email">E-mail corporativo</label>
            <input id="cf-email" v-model="form.email" type="email" required />
          </div>

          <div class="field field-full">
            <button type="submit" class="btn-cotar btn-pulse">SOLICITAR COTAÇÃO</button>
          </div>

        </form>

        <div v-else class="cotacao-success">
          <v-icon size="48" color="#0EA271">mdi-check-circle</v-icon>
          <p class="cotacao-success-text">Cotação recebida! Nossa equipe entrará em contato em até 4 horas úteis com a melhor proposta para a sua carga.</p>
          <button class="btn-nova-cotacao" @click="novaCotacao">Solicitar nova cotação</button>
        </div>

      </div>

    </v-container>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

const enviado = ref(false)

const form = reactive({
  origem: '', destino: '', tipoCarga: '', peso: '', volume: '', prazo: '',
  nome: '', empresa: '', whatsapp: '', email: '',
})

const tiposCarga = ['Carga geral', 'Refrigerada', 'Frágil', 'Perigosa', 'Carga viva', 'Outro']
const prazos = ['Urgente (até 24h)', 'Padrão (2 a 5 dias)', 'Econômico (5+ dias)']

function mascararTelefone() {
  let v = form.whatsapp.replace(/\D/g,'').slice(0,11)
  if (v.length <= 10) v = v.replace(/^(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3')
  else v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/,'($1) $2-$3')
  form.whatsapp = v
}

function enviar() {
  enviado.value = true
}

function novaCotacao() {
  Object.keys(form).forEach((k) => { form[k] = '' })
  enviado.value = false
}
</script>

<style scoped>
.section-cotacao { padding: 48px 16px; background: var(--c-gray-light); }

.cotacao-intro { max-width: 680px; margin: 0 auto 36px; text-align: center; }
.section-eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: var(--c-green); margin-bottom: 14px; }
.section-heading { font-size: clamp(28px,3vw,44px); font-weight: 900; color: var(--c-blue-dark); letter-spacing: -0.03em; line-height: 1.08; margin-bottom: 16px; }
.section-body { font-size: 15px; color: var(--c-gray-text); line-height: 1.75; }

.cotacao-card { background: #fff; border: 1px solid var(--c-border); border-radius: 12px; padding: 40px; max-width: 960px; margin: 0 auto; }

.cotacao-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field label { font-size: 13px; font-weight: 700; color: var(--c-blue-dark); }
.field input, .field select {
  border: 1px solid var(--c-border); border-radius: 6px; padding: 12px 14px;
  font-size: 14px; font-family: inherit; color: var(--c-gray-text);
  background: #fff; transition: border-color 0.2s, box-shadow 0.2s; width: 100%;
}
.field input:focus, .field select:focus {
  outline: none; border-color: var(--c-green); box-shadow: 0 0 0 3px rgba(14,162,113,0.12);
}
.field-full { grid-column: 1 / -1; }

.btn-cotar {
  background: var(--c-green); color: #fff; font-weight: 800; font-size: 14px;
  letter-spacing: 0.06em; padding: 16px; border: none; border-radius: 6px;
  cursor: pointer; transition: background 0.2s, transform 0.2s; width: 100%;
  text-transform: uppercase; font-family: 'Barlow', 'Inter', sans-serif;
}
.btn-cotar:hover { background: var(--c-green-dark); transform: translateY(-2px); }

.cotacao-success { text-align: center; padding: 48px 24px; }
.cotacao-success-text { font-size: 16px; color: var(--c-gray-text); max-width: 480px; margin: 16px auto 24px; line-height: 1.7; }
.btn-nova-cotacao {
  background: transparent; border: 2px solid var(--c-blue-dark); color: var(--c-blue-dark);
  padding: 10px 24px; border-radius: 6px; font-weight: 700; cursor: pointer; transition: all 0.2s;
}
.btn-nova-cotacao:hover { background: var(--c-blue-dark); color: #fff; }

@media (max-width: 768px) {
  .cotacao-grid { grid-template-columns: 1fr; }
  .cotacao-card { padding: 24px; }
}
</style>
