# Como instalar e rodar

## Pré-requisito
Você precisa ter o **Node.js** instalado (versão 18 ou superior).
Download: https://nodejs.org

## Passos

```bash
# 1. Entre na pasta do projeto
cd boteco-da-arvore

# 2. Instale as dependências (só na primeira vez)
npm install

# 3. Rode o servidor de desenvolvimento
npm start
```

Acesse no navegador: **http://localhost:4200**

## Login de teste
- **E-mail:** admin@boteco.com
- **Senha:** 123456

## Se aparecer erro de versão do Angular CLI global
Use o CLI local do projeto:
```bash
npx ng serve
```

## Para adicionar pratos ao cardápio
Edite o array `FOODS` em:
`src/app/services/app-state.service.ts`

```typescript
export const FOODS: Food[] = [
  {
    id: 1,
    name: 'Porção de Batata Frita',
    category: 'Porções',   // Porções | Entrada | Pratos | Bebidas
    price: 25,
    rating: 4.8,
    time: '20 min',
    img: 'https://url-da-imagem.com/batata.jpg',
    desc: 'Batatas fritas crocantes com molho especial da casa.',
  },
];
```
