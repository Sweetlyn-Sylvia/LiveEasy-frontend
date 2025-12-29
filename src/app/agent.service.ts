import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AgentPerformance } from './models/agent-performance.model';

export interface Parcel {
  parcelID: string;
  senderName: string;
  receievrName: string;
  senderAddress: string;
  receiverAddress: string;
  receiverContactNumber: string;
  weight: number;
  status: string;
  date: string;
  fastDelivery: boolean;
}

export interface PerformanceBadge {
  weekly: string;
  monthly: string;
  weeklyDelivered: number;
  weeklyTotal: number;
  monthlyDelivered: number;
  monthlyTotal: number;
}

@Injectable({
  providedIn: 'root'
})
export class AgentService {
  private apiUrl = 'http://localhost:5225/api/';

  constructor(private http: HttpClient) {}

  signup(agentData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}Agent/signup`, agentData);
  }

  login(loginData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}Agent/login`, loginData);
  }

  getProfile(agentId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}Agent/profile/${agentId}`);
  }

  updateProfile(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}Agent/update-profile`, data, { responseType: 'text' });
  }

  changePassword(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}Agent/change-password`, data, { responseType: 'text' });
  }

  createParcel(parcelData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}ParcelCreation/add`, parcelData);
  }

  getParcels(agentID: string): Observable<Parcel[]> {
    return this.http.get<Parcel[]>(`${this.apiUrl}ParcelCreation/getparcels/${agentID}`);
  }

  updateParcelStatus(parcelID: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}ParcelCreation/update-status/${parcelID}`, data);
  }

  getAgentPerformance(): Observable<AgentPerformance[]> {
    return this.http.get<AgentPerformance[]>(`${this.apiUrl}Agent/performance`);
  }

  getAgentAll(): Observable<any> {
    return this.http.get(`${this.apiUrl}Agent/all`);
  }

  getPerformanceBadge(agentId: string): Observable<PerformanceBadge> {
    return this.http.get<PerformanceBadge>(`${this.apiUrl}Agent/performance-badge/${agentId}`);
  }

  deleteAgent(agentId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}Agent/delete/${agentId}`);
  }
}
