---
"@grupoitss/prizm-ui": patch
---

SearchPopover obsoleto (DS-114): use o Combobox, que já traz a lista de sugestões, a semântica de combobox e o teclado. O componente continua funcionando, avisa no console em desenvolvimento e sai na próxima versão major. A story "Busca de membros" do Combobox mostra a migração, com resultados filtrados por quem usa (`filter={null}`, `filteredItems` e `onInputValueChange`).
