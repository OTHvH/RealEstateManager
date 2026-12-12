import { Component } from '@angular/core';

@Component({
  selector: 'app-customers-dashboard',
  templateUrl: './customers-dashboard.component.html',
  styleUrls: ['./customers-dashboard.component.css']
})
export class CustomersDashboardComponent {

  constructor() { }

  login(): void {

    var username = (document.getElementById("logUsername")as HTMLInputElement).value;
    var password = (document.getElementById("logPassword")as HTMLInputElement).value;
    if (username === "admin" && password === "admin") {
        document.getElementById("login-container").style.display = "none";
        // Mostra la componente dei preventivi
        document.getElementById("preventive-container").style.display = "";
        alert("Login come admin avvenuto con successo!");
    } else {
        alert("Login non è andato a buon fine!");
    }
  }
  myLogPassword() {
    const a = document.getElementById("logPassword") as HTMLInputElement;
    const b = document.getElementById("eye");
    const c = document.getElementById("eye-slash");
    if (a.type === "password") {
      a.type = "text";
      b.style.opacity = "0";
      c.style.opacity = "1";
    } else {
      a.type = "password";
      b.style.opacity = "1";
      c.style.opacity = "0";
    }
  }

  onKeyUp(event: KeyboardEvent) {
    if (event.keyCode === 13) {
      this.login();
    }
  }
  
}
