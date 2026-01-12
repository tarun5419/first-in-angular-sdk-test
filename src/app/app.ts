import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MySdkService } from 'tarun-my-sdk';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('testSdk');
  constructor(private sdk : MySdkService){
    this.sdk.getUsers().subscribe((uName: any)=>{
      console.log(`User name is : ${uName}`)
    })
    console.log(this.sdk.usersName,"usersName")
  }
}
