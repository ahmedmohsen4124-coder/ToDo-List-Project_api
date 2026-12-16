
import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { TaskService } from './services/task.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  name = '';
  email = '';
  password = '';

  isRegister = false;
  isLoggedIn = false;

  tasks: any[] = [];

  title = '';
  description = '';
  dueDate = '';

  editMode = false;
  editId: number = 0;

  constructor(
    private authService: AuthService,
    private taskService: TaskService
  ) { }

  ngOnInit() {
    if (localStorage.getItem('token')) {
      this.isLoggedIn = true;
      this.getTasks();
    }
  }

  login() {
    const user = {
      email: this.email,
      password: this.password
    };

    this.authService.login(user).subscribe({
      next: (token: any) => {
        localStorage.setItem('token', token);
        this.isLoggedIn = true;
        this.getTasks();
        alert('Login Successful!');
      },
      error: () => {
        alert('Login Failed!');
      }
    });
  }

  register() {
    const user = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.authService.register(user).subscribe({
      next: () => {
        alert('Register Successful!');
        this.isRegister = false;
      },
      error: () => {
        alert('Register Failed!');
      }
    });
  }

  getTasks() {
    this.taskService.getTasks().subscribe({
      next: (data: any) => {
        this.tasks = data;
      },
      error: () => {
        alert('Could not load tasks!');
      }
    });
  }

  addTask() {
    const task = {
      title: this.title,
      description: this.description,
      dueDate: this.dueDate,
      status: 'PENDING'
    };

    this.taskService.addTask(task).subscribe({
      next: () => {
        this.title = '';
        this.description = '';
        this.dueDate = '';
        this.getTasks();
      },
      error: () => {
        alert('Could not add task!');
      }
    });
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.getTasks();
      },
      error: () => {
        alert('Could not delete task!');
      }
    });
  }

  editTask(task: any) {
    this.editMode = true;
    this.editId = task.id;

    this.title = task.title;
    this.description = task.description;
    this.dueDate = task.dueDate;
  }

  saveTask() {
    const task = {
      title: this.title,
      description: this.description,
      dueDate: this.dueDate,
      status: 'PENDING'
    };

    this.taskService.updateTask(this.editId, task).subscribe({
      next: () => {
        this.editMode = false;
        this.title = '';
        this.description = '';
        this.dueDate = '';

        this.getTasks();

        alert('Task Updated Successfully!');
      },
      error: () => {
        alert('Could not update task!');
      }
    });
  }

  completeTask(task: any) {
    const updatedTask = {
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
      status: 'COMPLETED'
    };

    this.taskService.updateTask(task.id, updatedTask).subscribe({
      next: () => {
        this.getTasks();
      },
      error: () => {
        alert('Could not complete task!');
      }
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.isLoggedIn = false;
    this.tasks = [];
  }

}
