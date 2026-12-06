<script setup lang="ts">
const sections = [
  {
    title: 'Como armazenar o seu violão',
    intro: 'Um bom armazenamento do violão é fundamental para manter o instrumento em bom estado. Veja algumas dicas:',
    items: [
      'Armazene o violão em um estojo apropriado para protegê-lo da umidade e da poeira;',
      'Mantenha o violão longe de fontes de calor e umidade, como janelas e portas;',
      'Não deixe o violão exposto ao sol;',
      'Evite deixar o violão encostado em paredes ou móveis;',
      'Procure manter o violão sempre na posição horizontal;',
    ],
  },
  {
    title: 'Como limpar o seu violão',
    intro: 'Para limpar o violão, é importante tomar alguns cuidados para não danificar a madeira.',
    items: [
      'Utilize um pano macio e levemente úmido para limpar o violão;',
      'Evite utilizar produtos de limpeza comuns, como álcool e produtos abrasivos;',
      'Para uma limpeza mais profunda, utilize um limpador específico para instrumentos musicais;',
      'Se o violão estiver muito sujo ou manchado, procure um profissional especializado para fazer a limpeza.',
    ],
  },
  {
    title: 'Como trocar as cordas do seu violão',
    intro: 'As cordas do violão devem ser trocadas regularmente para garantir um som de qualidade.',
    items: [
      'Retire as cordas antigas do violão;',
      'Limpe bem a área onde as cordas ficavam;',
      'Coloque as novas cordas no violão, uma de cada vez, começando pela corda mais fina;',
      'Afine o violão após trocar as cordas.',
    ],
  },
]
</script>

<template>
  <div class="cautions">
    <div class="cautions-content">
      <h1>Como Cuidar Bem do seu Violão</h1>
      <p class="subtitle"><i>Dicas Para Manter seu Violão em Ótimo Estado</i></p>
      <p class="intro">
        Um violão bem cuidado não só garante um som de qualidade, como também prolonga a vida útil do
        instrumento. No entanto, muitos músicos iniciantes e até mesmo experientes não sabem como cuidar
        corretamente do seu violão. Para manter seu violão em bom estado e garantir uma boa sonoridade, o
        principal cuidado é proteger o instrumento contra variações bruscas de temperatura, umidade e
        realizar a limpeza adequada após o uso.
      </p>

      <div class="grid">
        <article v-for="s in sections" :key="s.title" class="card">
          <h2><i>{{ s.title }}</i></h2>
          <p>{{ s.intro }}</p>
          <ul>
            <li v-for="item in s.items" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cautions {
  background-color: #a5783c;
}

.cautions-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(2rem, 6vw, 4rem) var(--gutter);
}

h1,
.subtitle {
  color: #fff;
  text-align: center;
}

h1 {
  margin-bottom: 0.4em;
}

.subtitle {
  font-weight: 800;
  font-size: clamp(1.1rem, 1rem + 1vw, 1.75rem);
}

.intro {
  max-width: 80ch;
  margin: 0 auto clamp(1.5rem, 4vw, 3rem);
  color: #fff;
  text-align: center;
  font-size: clamp(1rem, 0.95rem + 0.5vw, 1.3rem);
}

.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(1rem, 2.5vw, 1.75rem);
}

.card {
  padding: clamp(1.25rem, 3vw, 2rem);
  border-radius: 14px;
  background: rgba(40, 20, 5, 0.6);
  color: #fff;
}

.card h2 {
  color: #fff;
  font-size: clamp(1.25rem, 1.05rem + 1vw, 1.65rem);
}

.card p {
  color: #fff;
  font-size: clamp(1rem, 0.95rem + 0.3vw, 1.15rem);
}

.card ul {
  margin: 0;
  padding-left: 1.25rem;
  font-size: clamp(1rem, 0.95rem + 0.3vw, 1.15rem);
}

.card li + li {
  margin-top: 0.5rem;
}

/* Tablet: itens em 2 colunas, o último ocupa a linha toda */
@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .card:last-child {
    grid-column: 1 / -1;
  }
}

/* Notebook: 3 colunas */
@media (min-width: 1100px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .card:last-child {
    grid-column: auto;
  }
}
</style>
