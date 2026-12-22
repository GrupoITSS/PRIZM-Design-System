---
"@grupoitss/prizm-ui": minor
---

MaskedInput: máscara pelo nome, máscara de data e correções ao editar, colar e usar no celular.

**Novo**

- `mask` aceita o nome da máscara: `"cpf"`, `"cnpj"`, `"phone"`, `"cep"`, `"date"` e `"digits"`. O `MaskTypeEnum` e o `maskMappings` ficam obsoletos, mas continuam funcionando.
- Máscara de data (`dd/mm/aaaa`), que aceita também o formato da API (`2026-12-22`).
- `formatFieldValue` e `stripFieldValue` aceitam os mesmos nomes.

**Correções**

- O cursor fica onde a pessoa está editando; antes pulava para o fim e o próximo número entrava no lugar errado.
- Com o campo cheio, a tecla a mais é ignorada; antes empurrava o último dígito para fora.
- Telefone colado ou vindo da API com `+55`, ou com zero antes do DDD, sai certo. O `stripFieldValue` e o `splitPhoneBr` também tiram o `55`.
- `value` e `defaultValue` aparecem formatados desde o início.
- O celular abre o teclado numérico (no CNPJ, o normal, porque ele aceita letras).
- No escuro, o fundo é o mesmo do `Input`.

**Migração: a prop `error` saiu**

A mensagem de erro fica no `Field`, como no `Input`:

```diff
- <MaskedInput mask={MaskTypeEnum.CPF} error="CPF inválido." />
+ <Field data-invalid>
+   <FieldLabel htmlFor="cpf">CPF</FieldLabel>
+   <MaskedInput id="cpf" mask="cpf" aria-invalid aria-describedby="cpf-erro" />
+   <FieldError id="cpf-erro">CPF inválido.</FieldError>
+ </Field>
```

O componente não cria mais uma `div` em volta do campo.
