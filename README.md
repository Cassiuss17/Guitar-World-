# Violões World (guitar-world)

Site informativo sobre violões feito com **Vue 3 + Vite + TypeScript**. Apresenta os tipos de violão, os cuidados com o instrumento e um formulário de contato. O layout é responsivo e se adapta a celulares, tablets e notebooks.

## Páginas

| Rota | Conteúdo |
| --- | --- |
| `/` | Boas-vindas e carrossel de imagens |
| `/about` | Apresentação do site e galeria de fotos |
| `/types` | Tipos de violão: Clássicos, Acústicos, Eletroacústicos e Folk |
| `/cautions` | Cuidados: armazenar, limpar e trocar as cordas |
| `/contact` | Formulário de contato (valida os campos, mas ainda não envia a mensagem) |

## Tecnologias

Vue 3, Vue Router, Pinia, Vite, TypeScript e CSS puro (sem bibliotecas de estilo).

## Como executar

**Requisito:** Node.js `^20.19.0` ou `>=22.12.0`.

```sh
# 1. instalar as dependências (só na primeira vez)
npm install

# 2. iniciar o site em modo desenvolvimento
npm run dev
```

Abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

Outros comandos:

```sh
npm run build   # gera a versão de produção na pasta dist/
npm run preview # abre localmente a versão gerada pelo build
```

> Se der erro no `npm install` ou no `npm run dev` depois de copiar o projeto de outro computador ou sistema operacional (por exemplo, do Windows para o Linux), apague a pasta `node_modules` e rode `npm install` de novo.

## Como testar a responsividade

1. Com o site rodando, abra no Chrome ou no Edge e aperte `F12`.
2. Ative o modo dispositivo com `Ctrl+Shift+M`.
3. Alterne entre celular (360 px), tablet (768 px) e notebook (1366 px).

## Estrutura de pastas

```
guitar-world/
├── index.html          # página HTML base
├── public/img/         # imagens do site
└── src/
    ├── main.ts         # ponto de entrada
    ├── App.vue         # cabeçalho, menu e rodapé
    ├── assets/         # estilos globais
    ├── components/     # rodapé
    ├── router/         # rotas
    └── views/          # as 5 páginas
```
