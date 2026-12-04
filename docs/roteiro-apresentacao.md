# Roteiro de apresentação — AgendaLocal (≈ 10 minutos)

## Divisão entre os integrantes

| Integrante | Parte | Tempo |
|---|---|---|
| 1 | Problema, objetivo, público-alvo e navegação | 2 min |
| 2 | Telas Início e Explorar (pesquisa e filtro) | 2 min |
| 3 | Detalhes do evento e Favoritos | 2 min |
| 4 | Cadastrar evento e Meus eventos (editar/excluir) | 2 min |
| 5 | Tecnologias, persistência, limitações e perguntas | 2 min |

Com menos pessoas, quem sobrar assume as partes vizinhas.

## 1. Problema, objetivo e público (2 min)

- **Problema:** informações sobre eventos da cidade ficam espalhadas em redes sociais e cartazes.
- **Objetivo:** reunir tudo em um app simples para descobrir, divulgar e organizar eventos.
- **Público:** moradores, estudantes e organizadores de eventos locais.
- Mostrar as quatro abas inferiores: Início, Explorar, Favoritos e Meus eventos.
- Avisar: os eventos iniciais são **fictícios**, só para demonstração.

## 2. Início e Explorar (2 min)

- **Início:** logo, saudação, categorias, eventos em destaque e próximos eventos. Tocar numa categoria abre o Explorar já filtrado.
- **Explorar:** digitar "feira" na busca (pesquisa em tempo real por título e descrição); escolher uma categoria; mostrar que busca e filtro funcionam juntos; buscar algo inexistente e usar "Limpar filtros".

## 3. Detalhes e Favoritos (2 min)

- Abrir um evento: mostrar descrição, data, horário, cidade, local, organizador e preço/gratuito.
- Tocar em "Adicionar aos favoritos" → ir à aba Favoritos e ver o evento.
- Remover o favorito pelo coração do cartão e ver a lista esvaziar (mensagem de lista vazia).

## 4. Cadastrar e Meus eventos (2 min)

- Tentar salvar o formulário vazio → mostrar as mensagens de validação.
- Preencher um evento válido (data `DD/MM/AAAA`, horário `HH:mm`, pago com preço) e cadastrar.
- Mostrar o evento em Meus eventos, no Explorar e no Início.
- Editar o título e salvar; excluir mostrando o alerta de confirmação.

## 5. Tecnologias e persistência (2 min)

- React Native + Expo Go, JavaScript, Expo Router (abas e Stack).
- **EventsContext** guarda eventos e favoritos e oferece as funções: cadastrar, editar, excluir e favoritar. As telas só usam essas funções.
- **AsyncStorage** salva os dados no celular. Demonstração: fechar e reabrir o app — tudo continua lá.
- Limitações: dados só no aparelho, sem login nem backend.

## Perguntas prováveis e respostas simples

**Por que usar Context API?**
Para todas as telas compartilharem a mesma lista de eventos e favoritos. Quando algo muda, todas atualizam sozinhas.

**Onde os dados ficam guardados?**
No AsyncStorage, um armazenamento local do celular. Não há servidor.

**O que acontece na primeira vez que abre o app?**
Não há dados salvos, então o app carrega os seis eventos de exemplo. Nas próximas vezes usa só o que está salvo.

**Como o app sabe quais eventos são meus?**
Cada evento tem o campo `isMine`. Os de exemplo têm `false`; os que o usuário cadastra têm `true`.

**Como funciona a navegação?**
O Expo Router usa a estrutura de pastas: `app/(tabs)` são as abas e `app/evento` são telas abertas por cima (Stack), como `evento/[id]` para os detalhes.

**Como a tela de detalhes sabe qual evento mostrar?**
A rota recebe o id (`evento/[id]`), lido com `useLocalSearchParams`, e o app busca o evento no contexto.

**O que acontece se excluir um evento favoritado?**
Ele também é removido dos favoritos.

**Um evento criado no meu celular aparece no do colega?**
Não. Os dados são locais; sincronizar exigiria um backend, que está fora do escopo.

**Quais são as limitações?**
Sem login, sem backend, sem pagamentos, mapas ou notificações. É uma demonstração acadêmica.
