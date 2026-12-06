<script setup lang="ts">
import { ref } from 'vue'

const slides = [
  { src: '/img/Home/img2.jpg', alt: 'Imagem de um violão clássico' },
  { src: '/img/Home/img3.jpg', alt: 'Imagem de um violão moderno' },
  { src: '/img/Home/img4.jpg', alt: 'Imagem de um violão acústico' },
]

const track = ref<HTMLElement | null>(null)
const current = ref(0)

function onScroll() {
  const el = track.value
  if (!el || !el.clientWidth) return
  current.value = Math.round(el.scrollLeft / el.clientWidth)
}

function goTo(index: number) {
  const el = track.value
  if (!el) return
  const n = slides.length
  const i = (index + n) % n
  el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' })
}
</script>

<template>
  <div class="home">
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-text">
          <h1>Bem-vindo ao Violões World!</h1>
          <p>
            Explore o universo dos Violões, descubra os diferentes tipos, cuidados essenciais e muito mais.
            Seja você um iniciante ou um entusiasta experiente, aqui é o lugar para aprender e compartilhar
            sua paixão pela música.
          </p>
          <p>
            Navegue pelos nossos artigos, dicas e recursos para aprimorar suas habilidades e conhecer melhor
            o mundo dos Violões. Estamos aqui para ajudar você a encontrar o violão perfeito e a cuidar dele
            da melhor forma possível. Aproveite sua jornada musical conosco!
          </p>
        </div>
        <figure class="hero-figure">
          <img src="/img/Home/img1.jpg" alt="Imagem de um violão" width="1200" height="800" />
        </figure>
      </div>
    </section>

    <section class="discover">
      <div class="discover-inner">
        <h2>Descubra o Mundo dos Violões</h2>
        <p class="lead">
          Explore os diferentes tipos de violões, desde os clássicos até os modernos. Aprenda sobre os
          cuidados essenciais para manter seu violão em perfeito estado. Encontre dicas e truques para
          aprimorar suas habilidades musicais e tocar suas músicas favoritas.
        </p>

        <div class="carousel" role="region" aria-roledescription="carrossel" aria-label="Galeria de violões">
          <div ref="track" class="track" tabindex="0" @scroll.passive="onScroll">
            <img
              v-for="(s, i) in slides"
              :key="s.src"
              class="slide"
              :src="s.src"
              :alt="s.alt"
              width="1600"
              height="900"
              :loading="i === 0 ? 'eager' : 'lazy'"
            />
          </div>

          <button class="arrow prev" type="button" aria-label="Imagem anterior" @click="goTo(current - 1)">‹</button>
          <button class="arrow next" type="button" aria-label="Próxima imagem" @click="goTo(current + 1)">›</button>

          <div class="dots">
            <button
              v-for="(s, i) in slides"
              :key="s.src"
              type="button"
              :class="{ active: i === current }"
              :aria-label="`Ir para a imagem ${i + 1}`"
              :aria-current="i === current"
              @click="goTo(i)"
            ></button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  background: #000;
}

p {
  color: var(--gold);
}

h1,
h2 {
  color: var(--gold);
}

/* ---------- Hero ---------- */
.hero {
  padding: clamp(1.5rem, 5vw, 4rem) var(--gutter);
}

.hero-inner {
  display: grid;
  gap: 2rem;
  align-items: center;
  max-width: var(--content-max);
  margin: 0 auto;
}

.hero-text p {
  max-width: 60ch;
}

.hero-figure {
  margin: 0;
}

.hero-figure img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: 12px;
}

@media (min-width: 900px) {
  .hero-inner {
    grid-template-columns: 1.1fr 1fr;
    gap: clamp(2rem, 5vw, 5rem);
  }
}

/* ---------- Descubra ---------- */
.discover {
  background-color: #0e0e0e;
  text-align: center;
  padding: clamp(2rem, 5vw, 4rem) var(--gutter);
}

.discover-inner {
  max-width: var(--content-max);
  margin: 0 auto;
}

.discover h2 {
  font-size: clamp(1.6rem, 1.2rem + 2vw, 2.5rem);
}

.lead {
  max-width: 60ch;
  margin: 0 auto 2rem;
  font-size: clamp(1.05rem, 0.95rem + 0.6vw, 1.5rem);
}

/* ---------- Carrossel ---------- */
.carousel {
  position: relative;
  max-width: 60rem;
  margin: 0 auto;
  padding: clamp(0.5rem, 2vw, 2rem);
  background-color: #252525;
  border-radius: 16px;
}

.track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  border-radius: 12px;
}

.track::-webkit-scrollbar {
  display: none;
}

.slide {
  flex: 0 0 100%;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  scroll-snap-align: center;
  border-radius: 12px;
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  color: var(--gold);
  font-size: 1.75rem;
  line-height: 1;
  cursor: pointer;
}

.arrow.prev { left: clamp(0.75rem, 3vw, 2.5rem); }
.arrow.next { right: clamp(0.75rem, 3vw, 2.5rem); }

@media (hover: hover) {
  .arrow:hover { background: rgba(0, 0, 0, 0.8); }
}

.dots {
  display: flex;
  justify-content: center;
  gap: 0.25rem;
  margin-top: 0.5rem;
}

.dots button {
  position: relative;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.dots button::after {
  content: '';
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  background: #6b6b6b;
  transition: background-color 0.2s;
}

.dots button.active::after {
  background: var(--gold);
}
</style>
