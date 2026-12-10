import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {HttpClient, HttpParams} from '@angular/common/http';
import { inject } from '@angular/core';

@Component({
  imports: [RouterOutlet, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  inputFolder = '';
  private http = inject(HttpClient)

  sendFoldertoBackend(){
    console.info(this.inputFolder)
    let params = new HttpParams().set("folderName", this.inputFolder)
    this.http.get('http://localhost:8080/api/mapFolder', { params: params})
      .subscribe({
        next: () => console.info("Request sent"),
        error: error => console.error(error)
      })
  }
}
