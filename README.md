# Modulo de Votacao Interativa (Vue 3)

Projeto do desafio tecnico para simular uma votacao de tema em evento corporativo.

## Como rodar

1. `pnpm install`
2. `pnpm dev`
3. Abrir a URL mostrada no terminal (geralmente `http://localhost:5173`)

## Decisoes tecnicas

- Vue 3 + Composition API
- Pinia para centralizar o estado da votacao
- Componentes separados: `PollForm` (voto) e `PollResults` (resultado)
- Dados mockados locais e envio simulado com pequeno delay

## Segunda versao (o que eu faria)

- Criar uma area admin para cadastrar, editar e remover opcoes de voto, deixando a enquete dinamica
- Evoluir a arquitetura de UI com componente reutilizavel de notificacao (`BaseToast`) e estilos por componente
- Adotar um framework de UI (Bootstrap ou Quasar) para acelerar padronizacao visual e componentes
- Integrar com API real e controle para evitar voto duplicado
- Adicionar testes (store e interface)
- Melhorar acessibilidade e feedback visual
- Atualizacao de resultados em tempo real (SSE/WebSocket)

## Como usei IA

Usei IA para acelerar a estrutura inicial, organizar a logica da votacao e revisar o README. Depois, ajustei manualmente o codigo para manter o escopo simples e funcional.
