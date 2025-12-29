import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AgentService } from '../agent.service';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-create-parcel',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './create-parcel.component.html',
  styleUrls: ['./create-parcel.component.scss']
})
export class CreateParcelComponent {

  parcel = {
    SenderName: '',
    ReceievrName: '',
    SenderAddress: '',
    ReceiverAddress: '',
    ReceiverContactNumber: '',
    Weight: 0
  };

  agentID: string = localStorage.getItem('agentID') || '';
  currentDate: string = new Date().toLocaleString();


  baseRatePerKg = 50;
  fastDeliveryCharge = 200;


  deliveryAmount = 0;
  fastDelivery = false;
  paymentMode = '';
  isPaid = false;

  constructor(
    private agentService: AgentService,
    private router: Router,
    private themeService: ThemeService
  ) {}


  calculateAmount() {
    if (this.parcel.Weight <= 0) {
      this.deliveryAmount = 0;
      return;
    }

    this.deliveryAmount = this.parcel.Weight * this.baseRatePerKg;

    if (this.fastDelivery) {
      this.deliveryAmount += this.fastDeliveryCharge;
    }
  }


  onSubmit(parcelForm: any) {

    if (!this.agentID) {
      alert('Agent not logged in');
      this.router.navigate(['/login']);
      return;
    }

    if (!this.paymentMode || !this.isPaid) {
      alert('Please complete payment before creating parcel');
      return;
    }

    const parcelData = {
      ...this.parcel,
      AgentID: this.agentID,
      Date: new Date(),
      Status: 'Picked Up',
      DeliveryAmount: this.deliveryAmount,
      FastDelivery: this.fastDelivery,
      PaymentMode: this.paymentMode,
      IsPaid: this.isPaid
    };

    this.agentService.createParcel(parcelData).subscribe({
      next: (res: any) => {
        alert(`Parcel Created Successfully!\nParcel ID: ${res.parcelID}`);
        parcelForm.resetForm();
        this.resetPayment();
      },
      error: () => alert('Error creating parcel')
    });
  }

  resetPayment() {
    this.deliveryAmount = 0;
    this.fastDelivery = false;
    this.paymentMode = '';
    this.isPaid = false;
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  get isDarkMode(): boolean {
    return this.themeService.isDarkMode();
  }
}
