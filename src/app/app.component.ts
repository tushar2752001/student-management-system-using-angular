import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Students } from './interface/Students';
import { StudentsService } from './services/students.service';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,NgIf,FormsModule,NgFor],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'myapp';
  studentInformation:Students[]=[];

  constructor(private student:StudentsService){};

  ngOnInit(){

     this.student.getstudent().subscribe((data:Students[])=>{
      this.studentInformation=data;
      console.log(this.studentInformation);
     })
  }

  addInformation(student:Students){

    this.student.addstudents(student).subscribe((addstudent:Students)=>{
      console.log(addstudent);
    })


  }

  deletestudent(id:string){
     this.student.deletestudentInformation(id).subscribe((studentdata:Students)=>{
      console.log(studentdata);
     })
  }

 
  

  
  
  


  
  
}
