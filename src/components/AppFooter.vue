<script setup lang="ts">
const year = new Date().getFullYear()

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="site-footer">
    <div class="footer-inner">
      <span class="footer-spacer" aria-hidden="true"></span>

      <div class="footer-text">
        <p>© {{ year }} Guitar World - Site de Informações sobre violões</p>
        <p class="quote">
          "Violão é a alma da música, e aqui você encontra tudo para tocar a sua melodia."
        </p>
        <button class="footer-top" type="button" @click="toTop">Voltar ao topo</button>
      </div>

      <img class="footer-icon" src="/img/Home/Icon Guitar.png" alt="" width="120" height="120" loading="lazy" />
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: #000;
  text-align: center;
  padding: 2rem var(--gutter) calc(2rem + env(safe-area-inset-bottom));
}

.footer-inner {
  display: grid;
  grid-template-columns: 1fr;
  justify-items: center;
  gap: 1.25rem;
  max-width: var(--content-max);
  margin: 0 auto;
}

.footer-spacer {
  display: none;
}

.footer-text p {
  color: var(--gold);
  font-size: clamp(0.9rem, 0.85rem + 0.3vw, 1rem);
  max-width: 60ch;
  margin-inline: auto;
}

.quote {
  font-style: italic;
}

.footer-top {
  display: inline-block;
  min-height: 44px;
  padding: 0.5rem 1rem;
  border: 0;
  background: transparent;
  color: var(--gold);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.footer-top:hover {
  text-decoration: underline;
}

.footer-icon {
  width: 80px;
  height: 80px;
  object-fit: contain;
}

@media (min-width: 768px) {
  .footer-inner {
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
  }

  .footer-spacer {
    display: block;
  }

  .footer-icon {
    justify-self: end;
    width: 110px;
    height: 110px;
  }
}
</style>
