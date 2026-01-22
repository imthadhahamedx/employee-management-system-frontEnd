import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-form',
  imports: [FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {

  constructor(private httpClient: HttpClient) { }

  employee = {
    firstName: undefined,
    lastName: undefined,
    email: undefined,
    department: undefined,
    role: undefined
  }

  addEmployee() {
    this.httpClient.post("http://localhost:8080/employee", this.employee)
      .subscribe(data => {
        console.log(data);
        Swal.fire({
          title: "Saved!",
          text: "Employee added successfully!",
          icon: "success"
        });
      });
  }

}
