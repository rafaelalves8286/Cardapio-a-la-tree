# 🍺 Boteco da Árvore

Aplicativo de delivery para dark kitchen, construído em **Angular 17** com **Firebase** (Authentication + Firestore + Storage). O app cliente consome catálogo, autenticação e pedidos a partir de dois projetos Firebase distintos: um banco principal para usuários e pedidos, e o banco do painel de gerência para o cardápio.

---

## ✨ Funcionalidades

- **Autenticação** de clientes com Firebase Authentication (e-mail/senha)
- **Catálogo de produtos** (cardápio) carregado em tempo real do Firestore
- **Carrinho de compras** e fluxo completo de pedido
- **Pagamento** com opção de entrega ou Pix
- **Acompanhamento de pedidos** com status (`recebido`, `preparando`, `saiu_para_entrega`, `entregue`)
- **Perfil do usuário** com dados de contato e endereço
- Navegação SPA por telas (sem necessidade de rotas de URL)

---

## 🏗️ Arquitetura

```
src/
├── environments/
│   ├── environment.ts            # Credenciais Firebase (dev)
│   └── environment.prod.ts       # Credenciais Firebase (prod)
│
├── app/
│   ├── models/
│   │   ├── models.ts              # Modelos de UI (Food, CartItem, User, Screen)
│   │   ├── user.model.ts          # Modelo Firestore — coleção: clientes
│   │   ├── pedido.model.ts        # Modelo Firestore — coleção: pedidos
│   │   └── produto.model.ts       # Modelo Firestore — coleção: cardapio
│   │
│   ├── services/
│   │   ├── auth.service.ts        # Login/cadastro via Firebase Authentication
│   │   ├── pedido.service.ts      # CRUD de pedidos no Firestore
│   │   ├── produto.service.ts     # Leitura do catálogo (banco de gerência)
│   │   ├── firebase.service.ts    # Utilitários genéricos de Firestore/Auth
│   │   ├── storage.service.ts     # Upload de imagens no Firebase Storage
│   │   ├── firestore-gerencia.token.ts  # Token DI da instância secundária do Firestore
│   │   └── app-state.service.ts   # Estado global da aplicação
│   │
│   └── components/                # Telas: welcome, login, register, home,
│                                   # explore, detail, orders, payment,
│                                   # confirmation, processing, profile
│
├── main.ts                        # Bootstrap da app + providers do Firebase
└── firestore.rules                # Regras de segurança do Firestore
```

### Dois projetos Firebase, um app só

O app se conecta a **dois projetos Firebase diferentes ao mesmo tempo**:

| Projeto Firebase | Usado para | Onde é configurado |
|---|---|---|
| `cardapio-a-la-tree` | Authentication, pedidos (`pedidos`), cadastro de clientes (`clientes`) | `environment.firebase` |
| `gerencia-a-la-tree` | Catálogo de produtos (coleção `cardapio`), cadastrado pelo painel administrativo | `environment.firebaseGerencia` |

Isso é feito inicializando uma **segunda app Firebase nomeada** (`'gerencia'`) em `main.ts`, com sua própria instância de Firestore exposta via o token `FIRESTORE_GERENCIA`. O `ProdutoService` injeta esse token em vez do `Firestore` padrão, garantindo que o cardápio seja sempre lido do banco correto — sem interferir na autenticação ou nos pedidos, que continuam no projeto principal.

```ts
// main.ts (resumo)
provideFirebaseApp(() => initializeApp(environment.firebase));                      // app principal
provideFirebaseApp(() => initializeApp(environment.firebaseGerencia, 'gerencia'));  // app secundária
{ provide: FIRESTORE_GERENCIA, useFactory: () => getFirestore(getApp('gerencia')) }
```

---

## 🚀 Como rodar o projeto

### Pré-requisitos
- [Node.js](https://nodejs.org) 18+
- [Angular CLI](https://angular.dev/tools/cli) (`npm install -g @angular/cli`)
- Dois projetos Firebase já criados: `cardapio-a-la-tree` e `gerencia-a-la-tree`

### Passo a passo

```bash
# 1. Instalar dependências
npm install

# 2. Configurar credenciais Firebase em:
#    src/environments/environment.ts
#    src/environments/environment.prod.ts
#    (preencha firebase e firebaseGerencia com as chaves de cada projeto)

# 3. Rodar em modo desenvolvimento
npm start
# ou
ng serve

# 4. Build de produção
ng build
```

O app fica disponível em `http://localhost:4200`.

---

## 🔥 Configuração do Firebase

### Projeto principal (`cardapio-a-la-tree`)
1. Acesse o [Firebase Console](https://console.firebase.google.com)
2. Ative **Authentication** → método **E-mail/senha**
3. Crie um **Firestore Database** com as coleções `clientes` e `pedidos`
4. Copie as credenciais do app web para `environment.firebase`

### Projeto de gerência (`gerencia-a-la-tree`)
1. Crie (ou use) o projeto onde o painel administrativo cadastra os produtos
2. Garanta que a coleção `cardapio` existe e contém os campos do produto (nome, preço, imagem, ingredientes)
3. Copie as credenciais do app web para `environment.firebaseGerencia`

> 💡 O mapeamento de campos em `produto.service.ts` aceita tanto nomenclatura em português (`nome`, `preco`, `imagem`, `descricao`) quanto em inglês (`name`, `price`, `imageUrl`, `desc`), para ficar compatível com o que o painel de gerência grava no Firestore.

### Regras de segurança
As regras do Firestore estão em `firestore.rules` — publique-as no console de cada projeto correspondente.

---

## 🛠️ Stack técnica

- **Angular 17** (standalone components, sem NgModules)
- **@angular/fire 17** — integração oficial do Angular com Firebase
- **Firebase 10** — Authentication, Firestore, Storage
- **RxJS** — gerenciamento de estado reativo
- **TypeScript 5.4**

---

## 👥 Autores

- **Eduardo Teodoro** — Co-criador
- **Rafael Alves** — Co-criador

---

## 📄 Licença

Projeto privado — uso interno do Boteco da Árvore.
