import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SupervisorService {
  private apiUrl = 'http://localhost:5225/api/';

  constructor(private http: HttpClient) {}

  login(loginData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}Supervisior/login`, loginData);
  }

  getDashboardSummary(): Observable<any> {
    return this.http.get(`${this.apiUrl}Supervisior/dashboard-summary`);
  }


  getParcels(filters: any): Observable<any> {
    let params = new HttpParams();
    if (filters.status) params = params.set('status', filters.status);
    if (filters.agentId) params = params.set('agentId', filters.agentId);
    if (filters.deliveryDate) params = params.set('deliveryDate', filters.deliveryDate);
    return this.http.get(`${this.apiUrl}SupervisorParcel/all`, { params });
  }

  getParcelById(parcelId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}SupervisorParcel/${parcelId}`);
  }
getProfile(supervisorID: string): Observable<any> {
    return this.http.get(this.apiUrl + "Supervisior/SUP1001");
  }

  updateProfile(data: any): Observable<any> {
    return this.http.put(this.apiUrl + "Supervisior/update-profile", data);
  }
  getNotifications(): Observable<any> {
    return this.http.get(`${this.apiUrl}Supervisior/notifications`);
  }

  getAgents(): Observable<any> {
    return this.http.get(`${this.apiUrl}Supervisior/agents`);
  }


  sendReminder(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}Supervisior/send-reminder`, payload);
  }
  assignAgent(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}Supervisior/assign-agent`, data);
  }

getPendingLeaveCount() {
  return this.http.get<number>('http://localhost:5225/api/Leave/pending-count');
}



}


