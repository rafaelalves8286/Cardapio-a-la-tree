# Configuração Firebase - Boteco da Árvore

## Credenciais
Edite:

src/environments/environment.ts
src/environments/environment.prod.ts

Substitua os valores COLE_SEU_* pelas credenciais do app Web no Firebase Console.

## Serviços para ativar
- Authentication > Email/Senha
- Firestore Database
- Storage

## Coleções usadas
- clientes
- produtos
- pedidos

## Rodar
npm install
npm start

## Build
npm run build

## Deploy
firebase init
firebase deploy
