import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent, DashboardComponent, EmployeesComponent, DepartmentsComponent, PositionsComponent, BranchesComponent, PayrollComponent } from './app/app.component';
bootstrapApplication(AppComponent, { providers: [provideRouter([
 {path:'',component:DashboardComponent},{path:'empleados',component:EmployeesComponent},{path:'departamentos',component:DepartmentsComponent},
 {path:'cargos',component:PositionsComponent},{path:'sucursales',component:BranchesComponent},{path:'nomina',component:PayrollComponent},{path:'**',redirectTo:''}
])] }).catch(err=>console.error(err));
