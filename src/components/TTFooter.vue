<template>
  <footer class="footer-wrap">
    <div class="footer-top-bar"></div>
    <v-container style="max-width:1280px">

      <div class="footer-main">
        <div class="footer-brand">
          <div class="mb-3">
            <img :src="require('@/assets/logo-transportadora.png')" style="height:80px; width:auto; display:block; margin-bottom:12px" alt="Transportadora Rápida Total" />
          </div>
          <p class="footer-desc">Agenciamento de fretes B2B para indústrias e distribuidores em todo o Brasil. Selecionamos a transportadora certa para cada carga e coordenamos toda a operação até a entrega.</p>
          <div class="footer-address">
            <v-icon size="14" color="#0EA271" class="mr-1">mdi-map-marker-outline</v-icon>
            Tanguá, RJ — Cobertura Nacional
          </div>
        </div>

        <div class="footer-links">
          <div class="footer-col">
            <div class="footer-col-title">Site</div>
            <router-link to="/" class="footer-link">Início</router-link>
            <router-link to="/sobre" class="footer-link">Sobre nós</router-link>
            <router-link to="/como-funciona" class="footer-link">Como funciona</router-link>
            <router-link to="/parceiro" class="footer-link">Seja parceiro</router-link>
            <router-link to="/solicitar" class="footer-link">Cotar frete</router-link>
          </div>
          <div class="footer-col">
            <div class="footer-col-title">Empresa</div>
            <span class="footer-info">TRANSPORTADORA RAPIDA TOTAL LTDA - ME</span>
            <span class="footer-info">CNPJ: 48.014.378/0001-70</span>
            <span class="footer-info">Tanguá, RJ</span>
          </div>
          <div class="footer-col">
            <div class="footer-col-title">Contato</div>
            <a href="https://wa.me/5511924477851" target="_blank" class="footer-link footer-contact">
              <v-icon size="13" color="#0EA271" class="mr-1">mdi-whatsapp</v-icon>
              (11) 92447-7851
            </a>
            <a href="mailto:atendimento@transportadorarapidatotal.com.br" class="footer-link footer-contact">
              <v-icon size="13" color="#0EA271" class="mr-1">mdi-email-outline</v-icon>
              atendimento@transportadorarapidatotal.com.br
            </a>
            <span class="footer-info mt-2">SAC • Seg–Sex, 8h–18h</span>
          </div>
          <div class="footer-col">
            <div class="footer-col-title">Legal</div>
            <router-link to="/termos" class="footer-link">Termos de Uso</router-link>
            <router-link to="/privacidade" class="footer-link">Privacidade</router-link>
            <router-link to="/politica-de-repasse" class="footer-link">Política de Repasse</router-link>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>Transportadora Rápida Total · CNPJ 48.014.378/0001-70 · Tanguá, RJ · Cobertura Nacional</span>
        <span class="footer-cnae">CNAE 5250-8/03 | Agenciamento de cargas</span>
      </div>

    </v-container>
  </footer>
</template>

<style scoped>
.footer-wrap { background: var(--c-blue-dark); padding: 0 0 0; }
.footer-top-bar { height: 3px; background: var(--gradient-green); }
.footer-main { display: grid; grid-template-columns: 1.2fr 2fr; gap: 80px; padding: 56px 0 40px; }
.logo-mark { width: 40px; height: 40px; background: var(--c-green); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 900; color: #fff; flex-shrink: 0; }
.footer-desc { font-size: 13px; color: rgba(255,255,255,0.4); line-height: 1.7; margin-bottom: 16px; max-width: 300px; }
.footer-address { font-size: 12px; color: rgba(255,255,255,0.35); display: flex; align-items: center; }
.footer-links { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }
.footer-col { display: flex; flex-direction: column; gap: 10px; }
.footer-col-title { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.25); margin-bottom: 4px; }
.footer-link { font-size: 13px; color: rgba(255,255,255,0.55); text-decoration: none; transition: color 0.2s; }
.footer-link:hover { color: var(--c-green); }
.footer-contact { display: flex; align-items: center; }
.footer-info { font-size: 12px; color: rgba(255,255,255,0.35); }
.footer-bottom { display: flex; justify-content: space-between; align-items: center; padding: 20px 0; border-top: 1px solid rgba(255,255,255,0.06); font-size: 12px; color: rgba(255,255,255,0.2); flex-wrap: wrap; gap: 8px; }
.footer-cnae { font-size: 11px; color: rgba(255,255,255,0.15); }
@media (max-width: 900px) { .footer-main { grid-template-columns: 1fr; gap: 40px; } .footer-links { grid-template-columns: 1fr 1fr; } }
</style>
