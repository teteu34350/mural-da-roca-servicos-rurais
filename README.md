# LND Digital — serviços rurais da comunidade

Aplicativo web feito para o celular, que conecta **quem precisa de mão de obra** na roça com **quem procura serviço**.
Toda conversa acontece pelo WhatsApp: o app só mostra os anúncios.

Feito para pessoas com pouca familiaridade com tecnologia: letras grandes, botões grandes, cores com significado fixo
(🟩 WhatsApp · 🟧 oferecer trabalho · 🟦 anunciar serviço · 🟥 excluir) e nenhum menu escondido.
Visual moderno: fonte Plus Jakarta Sans, tema escuro com destaque verde-limão, cartões leves e barra de navegação flutuante.

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173 e mostra o endereço para testar no celular (mesma rede Wi-Fi)
npm run build    # gera a versão final em dist/
```

A cada envio para a branch `main`, o GitHub Actions publica o site no GitHub Pages.

## Organização

```
src/
  dados/        camada de dados (troque só aqui para usar Supabase/Firebase)
    storage.js      listarVagas, criarVaga, excluirAnuncio, renovarAnuncio, lerPerfil, salvarPerfil...
    constantes.js   habilidades, formas de pagamento, validade (30 dias), limite de anúncios (3)
    dadosIniciais.js anúncios de exemplo (números de WhatsApp FICTÍCIOS)
  componentes/  peças reutilizáveis (Botao, Card, BotaoWhatsApp, SeletorDeHabilidades, BarraInferior...)
  telas/        abas e formulários
  utils/        máscaras, datas, link do WhatsApp, validação de formulário, instalação (PWA)
public/         manifesto, ícone e service worker (funciona sem internet)
```

## Importante

Hoje os dados ficam **só no celular de cada pessoa** (LocalStorage). Para todos os moradores verem os mesmos anúncios,
é preciso ligar um backend (Supabase ou Firebase), reescrevendo apenas `src/dados/storage.js`.
