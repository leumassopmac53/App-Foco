# DESIGN 

## DIREÇÃO VISUAL
Um ambiente calmo e produtivo, cores principais azul e preto.
Mascote: uma coruja azul amigavel.

## TOKENS

### CORES 
```CSS
:root {
  /* Backgrounds */
  --bg: hsl(240, 25%, 12%);
  --surface: hsl(240, 22%, 16%);
  --surface-raised: hsl(240, 20%, 19%);

  /* Brand */
  --primary: hsl(220, 85%, 55%);
  --primary-hover: hsl(220, 85%, 60%);
  --primary-soft: hsl(220, 65%, 22%);

  /* Text */
  --text: hsl(230, 35%, 95%);
  --text-muted: hsl(230, 15%, 65%);

  /* Borders */
  --border: hsl(240, 15%, 25%);

  /* Feedback */
  --success: hsl(145, 45%, 55%);
  --warning: hsl(40, 85%, 60%);
  --danger: hsl(0, 65%, 60%);
}
```

### TIPOGRAFIA
```CSS
.text {
  font-family: sans-serif;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: normal;
}
```

### BORDAS, PADDING E GAP
Niveis de multiplo de 4

## REGRAS
- O layout deve ser focado em mobile.
- O layout deve ser um só, nada de container arredondados com
outros container em cima.
- Apenas inputs e botões podem ser arredondados.
- Usar a regra de 3 partes.