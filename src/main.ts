import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideFirebaseApp, initializeApp, getApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideStorage, getStorage } from '@angular/fire/storage';
import { environment } from './environments/environment';
import { FIRESTORE_GERENCIA } from './app/services/firestore-gerencia.token';

bootstrapApplication(AppComponent, {
  providers: [
    // App principal (cardapio-a-la-tree): login, pedidos, cadastros
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideStorage(() => getStorage()),
    // App secundária, nomeada 'gerencia' (gerencia-a-la-tree): catálogo/cardápio
    provideFirebaseApp(() => initializeApp(environment.firebaseGerencia, 'gerencia')),
    {
      provide: FIRESTORE_GERENCIA,
      useFactory: () => getFirestore(getApp('gerencia')),
    },
  ],
}).catch(err => console.error(err));
