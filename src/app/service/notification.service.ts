import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { server } from '../utils/fileutils';
import { IResponse } from '../interface/response';

@Injectable()
export class NotificationService {
    private http = inject(HttpClient);

    constructor() { }

    messages$ = () => <Observable<IResponse>>
        this.http.get<IResponse>
            (`${server}/notification/messages`)
            .pipe(
                tap(console.log),
                catchError(this.handleError)
            );

    sendMessages$ = (form: FormData) => <Observable<IResponse>>
        this.http.post<IResponse>
            (`${server}/notification/reply`, form)
            .pipe(
                tap(console.log),
                catchError(this.handleError)
            );

    replyToMessage$ = (form: FormData) => <Observable<IResponse>>
        this.http.post<IResponse>
            (`${server}/notification/reply`, form)
            .pipe(
                tap(console.log),
                catchError(this.handleError)
            );

    getConversation$ = (conversationId: string) => <Observable<IResponse>>
        this.http.get<IResponse>
            (`${server}/notification/messages/${conversationId}`)
            .pipe(
                tap(console.log),
                catchError(this.handleError)
            );
    
    sendMessage$ = (form: FormData) => <Observable<IResponse>>
        this.http.post<IResponse>
            (`${server}/notification/messages`, form)
            .pipe(
                tap(console.log),
                catchError(this.handleError)
            );
    
    conversation$ = (conversationId: string) => <Observable<IResponse>>
        this.http.get<IResponse>
            (`${server}/notification/messages/${conversationId}`)
            .pipe(
                tap(console.log),
                catchError(this.handleError)
            );

    handleError = (httpErrorResponse: HttpErrorResponse): Observable<never> => {
        console.log(httpErrorResponse);
        let error: string = 'An error occurred. Please try again.';
        if (httpErrorResponse.error instanceof ErrorEvent) {
            error = `A client error occurred - ${httpErrorResponse.error.message}`;
            return throwError(() => error);
        }
        if (httpErrorResponse.error.message) {
            error = `${httpErrorResponse.error.message}`;
            return throwError(() => error);
        }
        if (httpErrorResponse.error.error) {
            error = `Please login in again`;
            return throwError(() => httpErrorResponse.error.error);
        }
        return throwError(() => error);
    }

}
