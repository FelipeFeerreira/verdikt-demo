# AGENTS.md — verdikt-demo

Regras para qualquer agente que trabalhe neste repositório.


## Anti-slop (regra de 09/12/2026)

- Código que só "funciona" não passa: antes de dizer pronto, varredura de slop (import/variável sem uso, `any` evitável, número mágico repetido, `catch` que engole erro, regra duplicada, teste ausente em caminho de dinheiro ou dado persistido), com a saída no relatório.
- Regra que se repete vira configuração no build (linter/checkstyle), com erro indicando arquivo e linha — não comentário de revisão.
- Refatoração estrutural começa com relatório de acoplamento (quem depende de quem) e diagrama antes/depois.
- Pedido vago não vira implementação: até três perguntas, cada uma com a resposta recomendada.
- Skill local `limpeza-de-slop-e-revisao` traz o procedimento completo.
