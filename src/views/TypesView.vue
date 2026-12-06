<script setup lang="ts">
const types = [
  {
    title: 'Clássicos',
    img: '/img/Tipos/img11.jpg',
    text: 'O violão de corte clássico geralmente tem duas características principais: é leve e possui cordas de nylon. Esse é um dos modelos de violão mais indicados para iniciantes no instrumento pois as cordas são mais macias do que as de aço, o que faz com que ele seja mais confortável pra quem está aprendendo. A sonoridade acústica dele é bem projetada, com isso você não vai precisar de caixa de som ou amplificador pra ouvi-lo.',
  },
  {
    title: 'Acústicos',
    img: '/img/Tipos/img12.jpg',
    text: 'O violão acústico é um dos modelos mais populares e versáteis, sendo amplamente utilizado em diversos estilos musicais. Ele possui cordas de aço, o que proporciona um som mais brilhante e potente. É ideal para apresentações ao vivo, gravações e prática em casa. Além disso, o violão acústico pode ser encontrado em diferentes tamanhos e formatos, permitindo que músicos de todos os níveis encontrem o modelo que melhor se adapta às suas necessidades.',
  },
  {
    title: 'Eletroacústicos',
    img: '/img/Tipos/img13.jpg',
    text: 'O violão eletroacústico é uma combinação do violão acústico com a capacidade de amplificação elétrica. Ele possui um captador embutido que permite conectar o instrumento a um amplificador ou sistema de som, tornando-o ideal para apresentações ao vivo e gravações. O violão eletroacústico mantém a sonoridade natural do violão acústico, mas oferece a flexibilidade de ser amplificado quando necessário. É uma escolha popular entre músicos que desejam versatilidade e praticidade em suas performances.',
  },
  {
    title: 'Folk',
    img: '/img/Tipos/img14.jpg',
    text: 'O violão folk é um modelo de violão acústico que se destaca por seu corpo maior e formato distinto. Ele é projetado para oferecer um som mais encorpado e ressonante, com graves mais profundos e agudos mais brilhantes. O violão folk é amplamente utilizado em estilos musicais como folk, country e rock acústico, proporcionando uma sonoridade rica e envolvente. Além disso, ele é confortável de tocar, tornando-se uma escolha popular entre músicos que buscam um instrumento versátil e expressivo.',
  },
]
</script>

<template>
  <div class="types">
    <header class="types-title">
      <h1>Tipos de Violões - O Universo de Alternativas</h1>
    </header>

    <section v-for="t in types" :key="t.title" class="type">
      <div class="type-media" :style="{ '--bg': `url('${t.img}')` }" role="img" :aria-label="`Violão ${t.title.toLowerCase()}`"></div>
      <div class="type-body">
        <h2>{{ t.title }}</h2>
        <p>{{ t.text }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.types {
  background-color: #a5783c;
}

.types-title {
  text-align: center;
  padding: clamp(1.5rem, 5vw, 3rem) var(--gutter);
}

.types-title h1 {
  color: #fff;
  margin: 0;
}

/* Celular: imagem em cima, texto embaixo (texto sempre legível) */
.type {
  display: flex;
  flex-direction: column;
  background-color: #2a1707;
}

.type-media {
  aspect-ratio: 3 / 2;
  background: var(--bg) center / cover no-repeat;
}

.type-body {
  padding: 1.5rem var(--gutter) 2rem;
}

.type-body h2,
.type-body p {
  color: #fff;
}

.type-body h2 {
  font-weight: 800;
}

.type-body p {
  margin: 0;
}

/* Tablet e notebook: texto sobre a imagem */
@media (min-width: 768px) {
  .type {
    position: relative;
    justify-content: flex-end;
    min-height: clamp(30rem, 85vh, 46rem);
  }

  .type-media {
    position: absolute;
    inset: 0;
    aspect-ratio: auto;
  }

  .type-media::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.15) 70%);
  }

  .type-body {
    position: relative;
    width: 100%;
    max-width: calc(52rem + var(--gutter) * 2);
    /* alinha o texto com o restante do conteúdo em telas muito largas */
    margin-left: max(0px, calc((100% - var(--content-max)) / 2));
    padding: 2rem var(--gutter) 3rem;
  }
}

/* Efeito parallax só em telas com mouse (iOS/touch não suportam bem) */
@media (min-width: 1024px) and (hover: hover) {
  .type-media {
    background-attachment: fixed;
  }
}
</style>
