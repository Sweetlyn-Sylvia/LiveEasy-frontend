import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { AgentService } from '../agent.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-update-status',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './update-status.component.html',
  styleUrls: ['./update-status.component.scss']
})
export class UpdateStatusComponent implements OnInit, AfterViewInit {

  parcels: any[] = [];
  filteredParcels: any[] = [];
  agentID: string = localStorage.getItem('agentID') || '';


  statusFilter: string = 'ALL';
  searchParcelId: string = '';
  fastDeliveryOnly: boolean = false;


  showRemarksPopup: boolean = false;
  selectedParcelID: string = '';
  selectedStatus: string = '';
  remarksText: string = '';
  capturedImage: string | null = null;
  showCamera: boolean = true;

  @ViewChild('video') videoElement!: ElementRef;
  @ViewChild('canvas') canvasElement!: ElementRef;
  videoStream: MediaStream | null = null;

  constructor(private agentService: AgentService, private themeService: ThemeService) {}

  ngOnInit() {
    this.loadParcels();
  }

  ngAfterViewInit() {
    
  }

  loadParcels() {
    this.agentService.getParcels(this.agentID).subscribe({
      next: (res: any) => {
        this.parcels = res;
        this.applyFilters();
      },
      error: (err) => {
        console.error(err);
        alert('No parcels found or error retrieving data.');
      }
    });
  }

  applyFilters() {
    this.filteredParcels = this.parcels.filter(p => {
      const matchesStatus = this.statusFilter === 'ALL' || p.status === this.statusFilter;
      const matchesParcelId = p.parcelID.toLowerCase().includes(this.searchParcelId.toLowerCase());
      const matchesFastDelivery = !this.fastDeliveryOnly || p.fastDelivery === true;
      return matchesStatus && matchesParcelId && matchesFastDelivery;
    });
  }

  setStatusFilter(status: string) {
    this.statusFilter = status;
    this.applyFilters();
  }

  toggleFastDelivery() {
    this.fastDeliveryOnly = !this.fastDeliveryOnly;
    this.applyFilters();
  }

  updateStatus(parcelID: string, newStatus: string) {
    if (newStatus === 'Delivered') {
      this.selectedParcelID = parcelID;
      this.selectedStatus = newStatus;
      this.showRemarksPopup = true;
      this.startCamera();
      return;
    }

    this.agentService.updateParcelStatus(parcelID, { newStatus }).subscribe({
      next: () => {
        alert(`Status updated to ${newStatus}`);
        this.loadParcels();
      },
      error: () => alert('Error updating status')
    });
  }

  startCamera() {
    this.showCamera = true;
    this.capturedImage = null;

    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        this.videoStream = stream;
        if (this.videoElement?.nativeElement) {
          this.videoElement.nativeElement.srcObject = stream;
        }
      })
      .catch(err => console.error("Error accessing camera:", err));
  }

  stopCamera() {
    if (this.videoStream) {
      this.videoStream.getTracks().forEach(track => track.stop());
    }
  }

  captureImage() {
    if (!this.videoElement || !this.canvasElement) return;

    const canvas: HTMLCanvasElement = this.canvasElement.nativeElement;
    const video: HTMLVideoElement = this.videoElement.nativeElement;

    canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);
    this.capturedImage = canvas.toDataURL('image/png');
    this.showCamera = false;
    this.stopCamera();
  }

  retakeImage() {
    this.startCamera();
  }

  submitRemarks() {
    const data: any = {
      newStatus: this.selectedStatus,
      remarks: this.remarksText
    };
    if (this.capturedImage) {
      data.deliveryImage = this.capturedImage;
    }

    this.agentService.updateParcelStatus(this.selectedParcelID, data).subscribe({
      next: () => {
        alert("Delivered with remarks & photo submitted successfully");
        this.closePopup();
        this.loadParcels();
      },
      error: () => alert('Error updating delivery status')
    });
  }

  closePopup() {
    this.showRemarksPopup = false;
    this.remarksText = '';
    this.capturedImage = null;
    this.stopCamera();
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  get isDarkMode(): boolean {
    return this.themeService.isDarkMode();
  }

  logout() {
    localStorage.removeItem('agentID');
    localStorage.removeItem('agentData');
    window.location.href = '/login';
  }
}
