---
"@grupoitss/prizm-ui": patch
---

Field: sai a classe `data-[invalid=true]:text-destructive` do contêiner, herdada do shadcn. Com erro, só o `FieldError` fica em `color/destructive`; o rótulo, a descrição e qualquer texto sem cor própria não mudam (DS-90). Teste novo.
