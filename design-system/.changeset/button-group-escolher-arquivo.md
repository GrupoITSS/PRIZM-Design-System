---
"@grupoitss/prizm-ui": patch
---

ButtonGroup: nova story "Escolher arquivo" e três testes para a composição do botão que abre o seletor de arquivos com um campo somente leitura mostrando o nome. O `Button` entra como `<label>` (`asChild`) com o `<input type="file">` dentro, escondido só visualmente, e o anel de foco aparece no rótulo. Sem mudança de API nem de visual nos componentes.
