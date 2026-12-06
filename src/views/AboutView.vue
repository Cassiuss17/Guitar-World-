<script setup lang="ts">
const cards = [
  { src: '/img/Sobre/card1.jpg', alt: 'Close de um violão com luz suave de janela', w: 900, h: 1318 },
  { src: '/img/Sobre/card2.jpg', alt: 'Violão com sombras de luz natural sobre o corpo', w: 900, h: 1200 },
  { src: '/img/Sobre/card3.jpg', alt: 'Violão em pé em um campo gramado', w: 900, h: 1200 },
  { src: '/img/Sobre/card4.jpg', alt: 'Violão sobre piso de madeira visto de cima', w: 900, h: 1350 },
]
</script>

<template>
  <div class="about">
    <div class="about-content">
      <h1>Arte &amp; Cordas - O Mundo dos Violões</h1>

      <p class="text">
        Descubra a beleza e a sonoridade dos violões em um espaço criado para músicos, estudantes e
        apaixonados por música. Nosso site reúne informações completas sobre modelos, estilos, técnicas e
        cuidados necessários para manter seu instrumento sempre em excelente condição. Seja para aprender,
        pesquisar ou encontrar inspiração, aqui você encontrará conteúdos úteis para aprimorar sua
        experiência musical.
      </p>

      <p class="text">
        Explore o universo dos violões, desde os clássicos até os modernos, e mergulhe em dicas valiosas
        para aprimorar suas habilidades musicais. Descubra como escolher o violão ideal para você, aprenda
        sobre manutenção e cuidados essenciais, e encontre recursos que irão ajudá-lo a tocar suas músicas
        favoritas com confiança e estilo. Seja você um iniciante ou um músico experiente, nosso site é o
        lugar perfeito para expandir seu conhecimento e paixão pelo mundo dos violões.
      </p>

      <ul class="cards">
        <li v-for="(c, i) in cards" :key="c.src">
          <img :src="c.src" :alt="c.alt" :width="c.w" :height="c.h" :loading="i < 2 ? 'eager' : 'lazy'" />
        </li>
      </ul>

      <h2>Sobre Nós</h2>
      <p class="text">
        O nosso site mostra informações detalhadas sobre violões, incluindo modelos, estilos e técnicas de
        toque. Nossa missão é promover o amor pela música e compartilhar conhecimento com a comunidade de
        músicos. Principalmente se você quer conhecer um pouco mais sobre qual violão você pode comprar
        para você e sua família.
      </p>
    </div>
  </div>
</template>

<style scoped>
.about {
  background-color: #553000;
}

.about-content {
  max-width: 1300px;
  margin: 0 auto;
  padding: clamp(2rem, 6vw, 5rem) var(--gutter);
  text-align: center;
}

h1,
h2 {
  color: var(--gold);
}

h2 {
  margin-top: clamp(1.5rem, 4vw, 3rem);
}

.text {
  max-width: 75ch;
  margin-inline: auto;
  color: var(--gold);
  font-weight: 600;
  font-size: clamp(1rem, 0.9rem + 0.6vw, 1.4rem);
}

.cards {
  list-style: none;
  margin: clamp(1.5rem, 4vw, 3rem) 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(0.75rem, 2vw, 1.5rem);
}

.cards img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: 1rem;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
}

@media (min-width: 900px) {
  .cards {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
