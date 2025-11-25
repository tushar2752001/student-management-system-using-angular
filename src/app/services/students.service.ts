import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Students } from '../interface/Students';

@Injectable({
  providedIn: 'root'
})
export class StudentsService {

  constructor(private http:HttpClient) { };

  getstudent():Observable<Students[]>{
    const api="http://localhost:3000/students";
    return this.http.get<Students[]>(api);
  }

  addstudents(student:Students):Observable<Students>{
    const api="http://localhost:3000/students";
    return this.http.post<Students>(api,student);
  }

  deletestudentInformation(id:string):Observable<Students>{

    const api="http://localhost:3000/students";
    return this.http.delete<Students>(api+"/"+id);
  }



  
  
 
}
