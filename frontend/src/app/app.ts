import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {HttpClient, HttpParams} from '@angular/common/http';
import { inject } from '@angular/core';
import {FolderinfoDto} from './folderinfo.dto';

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
    let params = new HttpParams().set("folderName", this.inputFolder)
    this.http.get<FolderinfoDto>('http://localhost:8080/api/mapFolder', { params: params})
      .subscribe({
        next: result => {
          console.info("Request sent. Result: " + result.name + ", " + result.subfolder.length + ", " + result.mainFrac + ", " + result.size);
        },
        error: error => console.error(error)
      })
  }
}
