import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private apiUrl = 'http://localhost:8080/api/tasks';

  constructor(private http: HttpClient) { }

  getTasks() {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      'Authorization': 'Bearer ' + token
    });

    return this.http.get(this.apiUrl, { headers });
  }

  addTask(task: any) {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      'Authorization': 'Bearer ' + token
    });

    return this.http.post(this.apiUrl, task, { headers });
  }

  deleteTask(id: number) {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      'Authorization': 'Bearer ' + token
    });

    return this.http.delete(this.apiUrl + '/' + id, { headers });
  }
  updateTask(id: number, task: any) {

  const token = localStorage.getItem('token');

  const headers = new HttpHeaders({
    'Authorization': 'Bearer ' + token
  });

  return this.http.put(this.apiUrl + '/' + id, task, { headers });
}

}