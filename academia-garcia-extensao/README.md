# Academia Garcia — Extensão Chrome (Beta)

Esta é a versão pública **de teste**, sem credenciais nem dados reais. Não está integrada ao Supabase ou à Academia Garcia.

## Como baixar
1. Acesse a pasta do repositório ou o botão **Code > Download ZIP** na página inicial do repositório.
2. Extraia o ZIP e entre na pasta `academia-garcia-extensao` (a que contém o arquivo `manifest.json`).
3. Abra `chrome://extensions` no Chrome.
4. Ative **Modo do desenvolvedor**, clique em **Carregar sem compactação**, selecione essa pasta.
5. Abra ou atualize `https://web.whatsapp.com/`. A barra DG aparece à esquerda.
6. Clique em **CRM** para abrir o Kanban em uma aba separada. Clique em **Editar** no cartão para inserir um número de teste real com DDI e DDD (exemplo: 5521...).
7. Clique no botão **WhatsApp**. A extensão deve **ativar a aba WhatsApp Web já aberta** e navegar para a conversa do número. Ela não abre uma segunda aba de WhatsApp.

## Funções demonstrativas
- Kanban com Inbox e etapas Novo cliente, Atendimento, Negociação, Venda, Desistiu, Follow Up e Sem condição.
- Movimentação de cartões por arrastar e soltar; contatos salvos somente no navegador.
- Botão de WhatsApp que reutiliza a aba existente.
- Agenda simples e gráfico de funil com contagens.

## Limitações
- Os contatos de exemplo são fictícios; substitua o telefone antes de testar a conversa.
- Não importa automaticamente contatos ou mensagens.
- Não sincroniza com a Academia Garcia.
- O WhatsApp Web pode recarregar ao navegar até uma conversa.
- Não desative as proteções de segurança do Chrome para instalar esta extensão.
- Desative temporariamente versões anteriores da extensão DG para evitar barras duplicadas.

Repositório de demonstração; **não é produto pronto para distribuição a corretores**.