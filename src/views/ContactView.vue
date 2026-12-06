<script setup lang="ts">
import { ref } from 'vue'

const sent = ref(false)

// Por enquanto o formulário só valida no navegador; o envio real depende de um back-end.
function onSubmit(e: Event) {
  sent.value = true
  ;(e.target as HTMLFormElement).reset()
}
</script>

<template>
  <div class="contact">
    <div class="contact-content">
      <h1>Contato</h1>

      <form class="form" @submit.prevent="onSubmit">
        <label for="nome">Nome</label>
        <input id="nome" type="text" name="nome" placeholder="Nome" autocomplete="name" required />

        <label for="email">Email</label>
        <input id="email" type="email" name="email" placeholder="Email" autocomplete="email" inputmode="email" required />

        <label for="data">Data</label>
        <input id="data" type="date" name="data" />

        <label for="assunto">Assunto</label>
        <select id="assunto" name="assunto" required>
          <option value="">Selecione um assunto</option>
          <option value="duvida">Dúvida</option>
          <option value="sugestao">Sugestão</option>
          <option value="reclamacao">Reclamação</option>
        </select>

        <label for="mensagem">Mensagem</label>
        <textarea id="mensagem" name="mensagem" rows="6" placeholder="Mensagem" required></textarea>

        <button class="button" type="submit">Enviar</button>

        <p v-if="sent" class="status" role="status">Obrigado! Recebemos a sua mensagem.</p>
      </form>
    </div>
  </div>
</template>

<style scoped>
.contact {
  background-color: #f0b467;
}

.contact-content {
  max-width: 600px;
  margin: 0 auto;
  padding: clamp(2rem, 6vw, 4rem) var(--gutter);
}

h1 {
  color: #3f1c00;
  text-align: center;
}

.form {
  display: flex;
  flex-direction: column;
}

label {
  margin: 0.75rem 0 0.25rem;
  color: #3f1c00;
  font-weight: 600;
}

input,
select,
textarea {
  width: 100%;
  min-height: 44px;
  padding: 0.6rem 0.75rem;
  font: inherit;
  font-size: 16px; /* evita zoom automático no iPhone */
  color: #000;
  background: #fff;
  border: 2px solid var(--brand);
  border-radius: 8px;
}

textarea {
  min-height: 150px;
  resize: vertical;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: var(--brand);
  box-shadow: 0 0 5px rgba(179, 45, 0, 0.5);
}

.button {
  align-self: center;
  width: 100%;
  max-width: 200px;
  min-height: 48px;
  margin-top: 1.5rem;
  padding: 0.5rem 1rem;
  font: inherit;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  background-color: var(--brand);
  color: #fff;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

@media (hover: hover) {
  .button:hover {
    background-color: var(--brand-dark);
    color: var(--gold);
  }
}

.status {
  margin: 1rem 0 0;
  text-align: center;
  color: #3f1c00;
  font-weight: 700;
}
</style>
