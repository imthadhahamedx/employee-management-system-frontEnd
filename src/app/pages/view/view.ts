import { NgFor } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-view',
  imports: [NgFor, FormsModule],
  templateUrl: './view.html',
  styleUrl: './view.css',
})
export class View {

  public employee = {
    id: undefined,
    firstName: undefined,
    lastName: undefined,
    email: undefined,
    department: undefined,
    role: undefined
  }

  constructor(private httpClient: HttpClient) {
    this.viewEmployees();
  }


  employeeList: any = null;

  viewEmployees() {
    this.httpClient.get("http://localhost:8080/employee")
      .subscribe(data => {
        console.log(data);
        this.employeeList = data;
      });
  }

  deleteEmployee(id: number) {
    Swal.fire({
      title: "Do you want to delete?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Delete",
      denyButtonText: `Don't delete`
    }).then((result) => {
      if (result.isConfirmed) {
        this.httpClient.delete(`http://localhost:8080/employee/${id}`, { responseType: 'text' })
          .subscribe(data => {
            console.log("deleted Successfully!");
            this.viewEmployees();
          })
        Swal.fire("Deleted!", "", "success");
      } else if (result.isDenied) {
        Swal.fire("Not deleted", "", "info");
      }
    });
  }

  editEmployee(selectedEmployee: { id: undefined; firstName: undefined; lastName: undefined; email: undefined; department: undefined; role: undefined; }) {
    this.employee = selectedEmployee;
  }

  updateEmployee() {
    this.httpClient.put(`http://localhost:8080/employee/${this.employee.id}`, this.employee, { responseType: 'text' })
      .subscribe(data => {
        console.log(data);
        Swal.fire({
          title: "Updated",
          text: "Employee updated successfully!",
          icon: "success"
        });
      });
  }
}