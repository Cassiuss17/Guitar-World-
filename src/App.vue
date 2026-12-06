<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import AppFooter from './components/AppFooter.vue'

const menuOpen = ref(false)
const route = useRoute()

// Fecha o menu ao navegar
watch(() => route.fullPath, () => {
  menuOpen.value = false
})

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') menuOpen.value = false
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <div class="header-inner">
        <RouterLink to="/" class="logo">Guitar world</RouterLink>

        <button
          class="menu-toggle"
          type="button"
          aria-controls="main-nav"
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'"
          @click="menuOpen = !menuOpen"
        >
          <span class="bars" :class="{ open: menuOpen }" aria-hidden="true"></span>
        </button>

        <nav id="main-nav" class="main-nav" :class="{ open: menuOpen }" aria-label="Principal">
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/about">Sobre</RouterLink>
          <RouterLink to="/types">Tipos</RouterLink>
          <RouterLink to="/cautions">Cuidados</RouterLink>
          <RouterLink to="/contact">Contato</RouterLink>
        </nav>
      </div>
    </header>

    <main class="app-main">
      <RouterView />
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
}

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.app-main > :deep(*) {
  flex: 1;
}

/* ---------- Header ---------- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--brand);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  padding-top: env(safe-area-inset-top);
}

.header-inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1600px;
  margin: 0 auto;
  min-height: 60px;
  padding: 0 var(--gutter);
}

.logo {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.25rem, 1rem + 1.5vw, 1.9rem);
  color: var(--ink);
  line-height: 1;
  padding: 0.5rem 0;
}

/* ---------- Menu (celular) ---------- */
.menu-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-right: -10px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.bars,
.bars::before,
.bars::after {
  display: block;
  width: 26px;
  height: 3px;
  border-radius: 2px;
  background: var(--ink);
  transition: transform 0.25s, background-color 0.25s;
}

.bars {
  position: relative;
}

.bars::before,
.bars::after {
  content: '';
  position: absolute;
  left: 0;
}

.bars::before { top: -8px; }
.bars::after { top: 8px; }

.bars.open { background: transparent; }
.bars.open::before { transform: translateY(8px) rotate(45deg); }
.bars.open::after { transform: translateY(-8px) rotate(-45deg); }

.main-nav {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  flex-direction: column;
  background-color: var(--brand);
  border-top: 1px solid rgba(0, 0, 0, 0.15);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.3);
  padding: 0.5rem var(--gutter) 1rem;
}

.main-nav.open {
  display: flex;
}

.main-nav a {
  display: block;
  padding: 0.85rem 0.75rem;
  border-radius: 9px;
  color: #fff4e0;
  font-weight: 600;
  font-size: 1.1rem;
}

.main-nav a.router-link-exact-active {
  background-color: var(--brand-dark);
}

@media (hover: hover) {
  .main-nav a:hover {
    background-color: var(--brand-dark);
  }
}

/* ---------- Tablet / notebook: menu horizontal ---------- */
@media (min-width: 768px) {
  .header-inner {
    min-height: 72px;
  }

  .menu-toggle {
    display: none;
  }

  .main-nav {
    position: static;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: clamp(0.25rem, 1.5vw, 1.25rem);
    background: transparent;
    border: 0;
    box-shadow: none;
    padding: 0;
  }

  .main-nav a {
    padding: 0.5rem 0.9rem;
    font-size: 1rem;
  }
}
</style>
