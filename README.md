# AgendaLocal

**A cidade acontece aqui.**

Aplicativo mobile feito com React Native e Expo para descobrir, divulgar e organizar eventos de uma cidade. Projeto acadêmico da disciplina de Desenvolvimento Mobile.

## Objetivo

Reunir em um só lugar eventos culturais, musicais, esportivos, acadêmicos, gastronômicos e comunitários, permitindo pesquisar, favoritar e cadastrar eventos.

## Problema resolvido

As informações sobre atividades locais ficam espalhadas em redes sociais, cartazes e vários canais. O AgendaLocal centraliza a descoberta e a divulgação desses eventos.

## Público-alvo

- Moradores que querem descobrir atividades na cidade.
- Estudantes interessados em eventos acadêmicos, culturais e esportivos.
- Organizadores que precisam divulgar eventos locais.

## Funcionalidades

- **Início:** saudação, busca rápida, categorias, eventos em destaque, próximos eventos e botão para cadastrar.
- **Explorar:** pesquisa por título e descrição combinada com filtro por categoria; mensagem quando não há resultados.
- **Detalhes do evento:** todas as informações, preço ou gratuidade, favoritar/desfavoritar e voltar.
- **Favoritos:** lista de eventos salvos, abertura de detalhes e remoção.
- **Cadastrar evento:** formulário com validação dos campos obrigatórios.
- **Meus eventos:** lista dos eventos criados pelo usuário, com editar e excluir (com confirmação).

## Tecnologias

React Native, Expo (Expo Go), JavaScript, Expo Router, Context API, AsyncStorage, `@expo/vector-icons`.

## Como instalar

Requisitos: Node.js e o app **Expo Go** no celular.

```bash
npm install
```

## Como executar

```bash
npx expo start
```

Leia o QR Code com o Expo Go (Android) ou com a câmera (iOS). Celular e computador devem estar na mesma rede Wi-Fi.

## Armazenamento local

Os dados ficam salvos no aparelho com AsyncStorage, nas chaves `@agendalocal/events` e `@agendalocal/favorites`. Na primeira execução são carregados os eventos de exemplo; depois disso, os dados salvos são sempre respeitados. Eventos, edições, exclusões e favoritos continuam após fechar e reabrir o app.

## Eventos de exemplo (fictícios)

Os seis eventos iniciais (Feira Cultural, Festival de Música, Campeonato de Futsal, Semana Acadêmica, Feira Gastronômica e Ação Comunitária) são **fictícios**, criados apenas para demonstração. A cidade "Cidade Exemplo" também é ilustrativa.

## Limitações

- Os dados ficam só no aparelho: um evento criado em um celular não aparece em outro.
- Não há login, backend, pagamentos, mapas ou notificações.
- O AsyncStorage não é criptografado; não cadastre dados sensíveis.
- Os eventos de exemplo têm datas em 2027. Na tela Início aparecem apenas eventos com data futura; na tela Explorar aparecem todos.

## 👥 Colaboradores

- Carlos Joab Pessoa de Oliveira
- José Michael Domingos
- Arthur Vinícius Gomes Souza
- Augusto Cesar Gomes Moreno