import { Component, OnInit } from '@angular/core';
// it is called class decorator
@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  printName(){
    alert("hello ! Dear i'm Sarkar Ji")
  }
  constructor(){
    console.log("constructor execute");
    //  properties Intialization

  }

  ngOnInit(): void {
    console.log("ngoninit execute");
  }
}
