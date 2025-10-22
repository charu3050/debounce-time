import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, NgForm } from '@angular/forms';
import { of, switchMap } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  searchControl: FormControl = new FormControl('');
  users:any[] =[]
  loading:any
  error:any
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query=>{
       if(!query){
     this.users =[]
     return of([])
       }
       this.loading = true;
        this.error = '';
        return this.http.get<any>(`https://api.github.com/search/users?q=${query}`).pipe(
          catchError(err =>{
            this.error = "Error while fetching requests"
            return of({items:[]})
          })
        )
      })
    ).subscribe((result)=>{
     this.loading = false
     this.users = result.items || []
    })
  }
}
