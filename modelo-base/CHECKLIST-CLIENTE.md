# Checklist de Onboarding — Novo Cliente Barbearia

Use este guia após o cliente aprovar a prévia e fechar o pacote (**R$ 397 implantação + R$ 27/mês** com hospedagem, domínio e qualquer manutenção no site inclusos, com prazo de **3 dias corridos** por ajuste).
Prazo de entrega combinado: **4 dias corridos** após o cliente enviar os materiais abaixo.

---

## 1. O que pedir ao cliente no WhatsApp

Envie esta lista simples assim que ele fechar:
- [ ] **Nome da barbearia** (como quer que apareça no site) e **logo** (se tiver em boa qualidade/PNG)
- [ ] **Bairro** e **endereço completo** (para Google Maps e SEO local)
- [ ] **Número do WhatsApp** para onde vão os agendamentos
- [ ] **@ do Instagram**
- [ ] **Lista de serviços e preços** (ex.: Corte, Barba, Corte + Barba, Sobrancelha, Acabamento)
- [ ] **Horários de funcionamento** (dias da semana, sábado, domingo/feriados)
- [ ] **6 fotos reais** (do Instagram ou do celular: cortes, barba, fachada/cadeiras, equipe)
- [ ] **3 avaliações reais do Google** (ou print/link da ficha do Google para copiar os melhores comentários)
- [ ] **Nome desejado para o link do site (domínio)** (já incluso no plano mensal de R$ 27/mês)

---

## 2. Substituindo os campos em `modelo-base/index.html`

Duplique a pasta `modelo-base/` para uma pasta do cliente (ex.: `clientes/barbearia-do-pirata/`) e substitua todos os campos entre colchetes:

- `[NOME]` → Nome da barbearia
- `[BAIRRO]` → Bairro em Natal/RN (ex.: `Ponta Negra`, `Tirol`)
- `[NÚMERO COM DDI]` → Somente dígitos com 55 + DDD + número (ex.: `5584999709746`)
- `[TELEFONE FORMATADO]` → Formato legível (ex.: `(84) 99970-9746`)
- `[@HANDLE]` → Arroba completo (ex.: `@barbeariadopirat_a`)
- `[HANDLE_SEM_ARROBA]` → Sem `@` para o link do Instagram (ex.: `barbeariadopirat_a`)
- `[ENDEREÇO COMPLETO]` → Rua, número, bairro, Natal/RN
- `[LINK GOOGLE MAPS]` / `[QUERY_MAPS_URL_ENCODED]` → Endereço codificado para o embed e botão do mapa
- `[HORÁRIOS]` → Horários de atendimento
- `R$ [X]` → Valores reais de cada serviço
- `[DEPOIMENTO 1]`, `[DEPOIMENTO 2]`, `[DEPOIMENTO 3]` e `[AUTOR 1..3]` → Avaliações reais do Google
- Imagens em `assets/images/`: substituir `hero.jpg` e `galeria-1.jpg` até `galeria-6.jpg` pelas fotos do cliente (otimizadas em `.jpg` ou `.webp`).

---

## 3. Publicação na Hostinger

1. Acessar o **hPanel da Hostinger** -> **Sites** -> **Gerenciador de Arquivos** (ou conectar domínio do cliente).
2. Abrir a pasta `public_html` do domínio/subdomínio do cliente.
3. Fazer upload de:
   - `index.html`
   - `styles.css`
   - `script.js`
   - pasta `assets/images/` com as fotos do cliente
4. Testar no celular (4G/Wi-Fi):
   - [ ] Todas as fotos carregam rápido
   - [ ] Botão "Agendar no WhatsApp" (Hero, Serviços, Localização e Flutuante) abre o número certo com mensagem preenchida
   - [ ] Mapa do Google mostra o endereço correto
   - [ ] Título no navegador aparece como `Barbearia em [BAIRRO], Natal/RN | [NOME]`
5. Enviar o link oficial ao cliente para aprovação final!
