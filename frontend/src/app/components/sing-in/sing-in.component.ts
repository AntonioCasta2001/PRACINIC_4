import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from 'src/app/interfaces/user';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-sing-in',
  templateUrl: './sing-in.component.html',
  styleUrls: ['./sing-in.component.css']
})
export class SingInComponent implements OnInit {
  name: string = "";
  lastname: string = "";
  email: string = "";
  registro: string = "";
  password: string = "";
  repeatpassword: string = "";
  toast: any;

  constructor(
    private _userService: UserService,
    private router: Router) {

  }
  ngOnInit(): void {

  }
  addUser() {
    if (this.name == "" ||
      this.lastname == "" ||
      this.email == "" ||
      this.registro == "" ||
      this.password == "" ||
      this.repeatpassword == ""
    ) {
      alert("los datos estan vacios");
      return
    } else if (this.password != this.repeatpassword) {
      alert("las claves son diferentes, verifica que sean iguales")
    }
    else {
      alert("Se han enviado los datos")
      const user: User = {
      name: this.name,
      lastname: this.lastname,
      email: this.email,
      registro: this.registro,
      password: this.password
    }
      this._userService.signIn(user).subscribe(data=>{
        this.toast.success(`${this.name} ${this.lastname} creado exitosamente`);
      })
      console.log(user);
      return
    }
    
    
    /*this.userService.signIn(user).subscribe(data => {
      this.toast.success(`${this.name} ${this.lastname} creado exitosamente`)
    })*/
  }

}
