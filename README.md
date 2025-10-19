# Fokus - App Pomodoro | Pedro Costa

Um aplicativo de Pomodoro desenvolvido com React Native e Expo para ajudar na gestão de tempo e foco.

## Funcionalidades

- **Timer Pomodoro**: Sessões de foco de 25 segundos
- **Pausas Curtas**: Intervalos de 5 segundos
- **Pausas Longas**: Intervalos de 15 segundos
- **Notificações**: Alertas ao final do timer (web) ou notificações nativas (mobile)
- **Feedback Háptico**: Vibração ao final do timer
- **Interface Intuitiva**: Design limpo e fácil de usar

## Tecnologias Utilizadas

- React Native
- Expo
- Expo Router
- Expo Notifications
- Expo Haptics

## Como Executar

1. Instale as dependências:

   ```bash
   npm install
   ```
2. Execute o app:

   ```bash
   npm start
   ```
3. Escolha a plataforma desejada (Android, iOS ou Web)

## Estrutura do Projeto

- `app/`: Páginas do app (usando Expo Router)
- `components/`: Componentes reutilizáveis
  - `ActionButton`: Botões para seleção de tipo de timer
  - `FokusButton`: Botão principal de iniciar/parar
  - `Timer`: Componente do contador regressivo
- `assets/`: Imagens e recursos estáticos

## Desenvolvimento

Este projeto foi criado para fins educacionais, demonstrando conceitos fundamentais do React Native e gerenciamento de estado para minha avaliação.
