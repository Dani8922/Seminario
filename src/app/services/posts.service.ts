import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { getSafePropertyAccessString } from "@angular/compiler";

@Injectable({
    providedIn: 'root',
})

export class PostsService{
    private apiUrl = 'https://jsonplaceholder.typicode.com/posts'

    constructor(private http: HttpClient){}

    getPosts(): Observable<any[]>{
        return this.http.get<any[]>(this.apiUrl)
    }
}