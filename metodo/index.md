# Apps Script com engenharia de software e IA no código

Autor: Kildere Sobral Irineu · https://www.kildere.si/competencias/#metodo · atualizado em 2026-12-20

Desenvolvo e mantenho sistemas em Google Apps Script com o código fora do editor do Google. O projeto fica numa pasta local, sincronizado pelo clasp e versionado em Git, e agentes de IA (Claude Code e Codex) criam, corrigem e ajustam o código direto no projeto, sob regras que eu escrevo. Homologação e produção são separadas, e a produção só recebe mudança com decisão humana.

> A IA acelera. A decisão continua humana.

## Fluxo

1. **Pedido** — em linguagem natural, vira tarefa com critério de aceite
2. **Agente no código** — Claude planeja e revisa, Codex executa
3. **Git e testes** — cada passo registrado, testes fora da plataforma
4. **Homologação** — o agente publica só no ambiente de teste
5. **Produção** — só com a minha confirmação

## Ferramentas e papéis

- **Google Apps Script**: A plataforma: Web App no domínio da Secretaria, Sheets como banco, Drive como repositório.
- **clasp**: A ponte: leva o projeto Apps Script para uma pasta local e de volta, e publica por ID de implantação.
- **Git**: A memória: um commit por item do plano, com o código de cada mudança.
- **Claude Code**: O arquiteto e revisor: plano, especificação, revisão do que foi feito.
- **Codex**: O executor: escreve o código, roda os scripts e publica em homologação.
- **AGENTS.md e CLAUDE.md**: O manual que eu escrevo: ordem de leitura, fronteiras, regras invioláveis e quando parar e perguntar.

## O ciclo, etapa por etapa

| # | Etapa | O que acontece | Evidência |
|---|---|---|---|
| 1 | Projeto local | O clasp traz o projeto Apps Script para uma pasta; o Git registra cada passo. | SisGEAEI: 412 commits, no padrão F<frente>-<item>. |
| 2 | Regras para o agente | Manual de execução com ordem de leitura, fronteiras, regras invioláveis, armadilhas do Apps Script e o momento de parar e perguntar. Skills próprias para tarefas que se repetem. | AGENTS.md e a skill atualizar-pac-sisgeaei (SisGEAEI); CLAUDE.md (SisCPAD). |
| 3 | Papéis definidos | Claude planeja e revisa; Codex executa. Uma IA confere a análise da outra, alegação por alegação. | SisGEAEI, divisão de papéis decidida em 11/07/2026. |
| 4 | Tarefa com critério de aceite | O pedido vira especificação com critérios de aceite. O agente altera o código direto no projeto e os testes rodam fora da plataforma. | SisGEAEI: prompts de tarefa e 66 scripts de teste. |
| 5 | Homologação | O agente publica só no ambiente de teste. Eu confiro em /dev; os usuários validam em /exec, num endereço fixo. | SisGEAEI, PEE-PB e SisCPAD. |
| 6 | Produção com decisão humana | Um script de publicação segura exige Git limpo, faz backup datado, pede confirmação, atualiza só o deployment fixo e registra o build. Agente não publica em produção. | clasp-push-seguro.ps1 (SisGEAEI); push.ps1 e publicar.ps1 (PEE-PB). |
| 7 | Manutenção no mesmo ciclo | Correção e ajuste seguem o mesmo caminho: o agente lê as regras, altera, testa e sobe para homologação; eu aprovo e promovo. | SisCPAD em uso, na versão 24. |

## Travas

- Produção é proibida a agentes de IA.
- O agente só publica em homologação, e só pelo script.
- Um código-fonte, dois projetos Apps Script: o ambiente vem das Script Properties, nunca de flag ou branch.
- O endereço de produção nunca lê a planilha de teste.
- Pedido fora do escopo vira fila de triagem, não código.
- Uma IA revisa a outra; eu decido o que entra.

## Estrutura de um projeto (SisGEAEI)

```
sisgeaei/
├── AGENTS.md                  manual de execução dos agentes
├── src/gas/
│   ├── Code.gs                fachada
│   ├── servicos/              regras de negócio
│   ├── RBAC.gs                perfis e escopo de acesso
│   ├── Config.gs              ambiente pelas Script Properties
│   ├── .clasp.dev.json        projeto de homologação
│   └── .clasp.prod.json       projeto de produção
├── scripts/
│   └── clasp-push-seguro.ps1  publicação segura
├── prompts/                   tarefas com critério de aceite
└── pac/pac_state.json         plano mestre: frentes e itens
```

## Números

- **412** — commits no SisGEAEI, um por item do plano
- **66** — scripts de teste no SisGEAEI
- **1 → 2** — um código-fonte, dois projetos Apps Script: homologação e produção
- **≈ 7 dias** — da lei aprovada ao MVP testado do SisPAFIR

## Onde foi aplicado

- **SisGEAEI** (Em homologação) — Ciclo completo: clasp, Git, AGENTS.md, dois agentes e publicação segura. https://www.kildere.si/projetos/sisgeaei/
- **SisCPAD** (Em uso) — clasp, ambientes separados e CLAUDE.md. Mantido no mesmo ciclo até a versão 24. https://www.kildere.si/projetos/siscpad/
- **PEE-PB 2026** (Aprovado · aguardando implantação) — Homologação e produção decididas pela URL, carimbo de build e publicação por ID de implantação. https://www.kildere.si/projetos/pee-pb/
- **SisPAFIR** (Pronto para demonstração) — clasp e implantação idempotente. Da lei ao MVP testado em cerca de uma semana. https://www.kildere.si/projetos/sispafir/

## Limites (não ampliar)

- O ciclo completo, com Git e dois agentes, está documentado no SisGEAEI. SisCPAD, SisPAFIR e PEE-PB usam clasp e scripts de publicação, mas não tinham Git na data dos orçamentos.
- Em uso: SisCPAD. SisGEAEI em homologação; PEE-PB aprovada, ainda sem uso; SisPAFIR aguardando a sanção da lei.
- As aplicações em Apps Script usam planilha como banco. A migração para Django e PostgreSQL está projetada para algumas e implementada no SisForm.
- É desenvolvimento assistido por IA com decisão humana: a IA escreve código; arquitetura, regras e publicação em produção são minhas.

## Palavras-chave

Google Apps Script · GAS · clasp · Git · Claude Code · Codex · agentes de IA · desenvolvimento assistido por IA · AGENTS.md · engenharia de prompts · skills · homologação e produção · deployment fixo · publicação segura · Web App · Google Sheets · Google Drive

## Contato

- LinkedIn: https://www.linkedin.com/in/kilderesobralirineu/
- E-mail: kilderesobral@hotmail.com
- WhatsApp: 83 999022201

---

[Kildere Sobral Irineu](https://www.linkedin.com/in/kilderesobralirineu/)  
Analista e Desenvolvedor de Sistemas - IA  
Administrador de Empresas - MBA Gestão  
Tel / Whatsapp 83 999022201
