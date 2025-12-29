
import { Routes } from '@angular/router';

import { AgentSignupComponent } from './agent-signup/agent-signup.component';
import { AgentLoginComponent } from './agent-login/agent-login.component';
import { HomeComponent } from './home/home.component';
import { AgentDashboardComponent } from './agent-dashboard/agent-dashboard.component';
import { CreateParcelComponent } from './create-parcel/create-parcel.component';
import { ViewParcelsComponent } from './view-parcels/view-parcels.component';
import { UpdateStatusComponent } from './update-status/update-status.component';
import { SupervisorLoginComponent } from './supervisor-login/supervisor-login.component';
import { SupervisorDashboardComponent } from './supervisor-dashboard/supervisor-dashboard.component';
import { SupervisorParcelsComponent } from './supervisor-parcels/supervisor-parcels.component';
import { SupervisorParcelDetailsComponent } from './supervisor-parcel-details/supervisor-parcel-details.component';
import { AgentPerformanceComponent } from './agent-performance/agent-performance.component';
import { ReportAnalysisComponent } from './report-analysis/report-analysis.component';
import { SupervisorProfileComponent } from './supervisor-profile/supervisor-profile.component';
import { AgentProfileComponent } from './agent-profile/agent-profile.component';
import { AgentBadgeComponent } from './agent-badge/agent-badge.component';
import { AgentLeaveComponent } from './agent-leave/agent-leave.component';
import { SupervisorLeaveComponent } from './supervisor-leave/supervisor-leave.component';
import { SupervisorAuthGuard } from './supervisor-auth.guard';
import { AgentAuthGuard } from './agent-auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: AgentLoginComponent },
  { path: 'signup', component: AgentSignupComponent },
  { path: 'dashboard', component: AgentDashboardComponent ,canActivate:[AgentAuthGuard]},
  {path:'create-parcel',component:CreateParcelComponent,canActivate:[AgentAuthGuard]},
  {path:'view-parcel',component:ViewParcelsComponent,canActivate:[AgentAuthGuard]},
  {path:'update-status',component:UpdateStatusComponent,canActivate:[AgentAuthGuard]},
  {path:'agent-profile',component:AgentProfileComponent,canActivate:[AgentAuthGuard]},
  {path:'agent-badge',component:AgentBadgeComponent,canActivate:[AgentAuthGuard]},
  {path:'agent-leave',component:AgentLeaveComponent,canActivate:[AgentAuthGuard]},




  {path:'supervisor-login',component:SupervisorLoginComponent},
  {path:'supervisor-dashboard',component:SupervisorDashboardComponent,canActivate: [SupervisorAuthGuard]},
  {path:'supervisor-parcels',component:SupervisorParcelsComponent,canActivate: [SupervisorAuthGuard]},
 { path: 'supervisor-parcel-details/:id', component: SupervisorParcelDetailsComponent, data: { ssr: false } },



  {path:'agent-performance',component:AgentPerformanceComponent,canActivate: [SupervisorAuthGuard]},
  {path:'supervisor-report',component:ReportAnalysisComponent,canActivate: [SupervisorAuthGuard]},
  {path:'supervisor-profile',component:SupervisorProfileComponent,canActivate: [SupervisorAuthGuard]},
  {path:'supervisor-leave',component:SupervisorLeaveComponent,canActivate:[SupervisorAuthGuard]},


];

