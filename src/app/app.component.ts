import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppStateService } from './services/app-state.service';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { HomeComponent } from './components/home/home.component';
import { ExploreComponent } from './components/explore/explore.component';
import { OrdersComponent } from './components/orders/orders.component';
import { DetailComponent } from './components/detail/detail.component';
import { PaymentComponent } from './components/payment/payment.component';
import { ConfirmationComponent } from './components/confirmation/confirmation.component';
import { ProcessingComponent } from './components/processing/processing.component';
import { ProfileComponent } from './components/profile/profile.component';
import { DayModalComponent } from './components/day-modal/day-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    WelcomeComponent, LoginComponent, RegisterComponent,
    HomeComponent, ExploreComponent, OrdersComponent,
    DetailComponent, PaymentComponent, ConfirmationComponent,
    ProcessingComponent, ProfileComponent, DayModalComponent,
  ],
  template: `
    <div class="app-shell">
      <app-welcome     *ngIf="state.currentScreen() === 'welcome'"></app-welcome>
      <app-login       *ngIf="state.currentScreen() === 'login'"></app-login>
      <app-register    *ngIf="state.currentScreen() === 'register'"></app-register>
      <app-home        *ngIf="state.currentScreen() === 'home'"></app-home>
      <app-explore     *ngIf="state.currentScreen() === 'explore'"></app-explore>
      <app-orders      *ngIf="state.currentScreen() === 'orders'"></app-orders>
      <app-detail      *ngIf="state.currentScreen() === 'detail'"></app-detail>
      <app-payment     *ngIf="state.currentScreen() === 'payment'"></app-payment>
      <app-confirmation *ngIf="state.currentScreen() === 'confirmation'"></app-confirmation>
      <app-processing  *ngIf="state.currentScreen() === 'processing'"></app-processing>
      <app-profile     *ngIf="state.currentScreen() === 'profile'"></app-profile>
      <app-day-modal   *ngIf="state.dayModalOpen()"></app-day-modal>
    </div>
  `,
})
export class AppComponent {
  constructor(public state: AppStateService) {}
}
