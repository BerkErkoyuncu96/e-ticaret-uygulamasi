import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class CustomToastrService {

  constructor(private toastr: ToastrService) {
   }
    message(message: string, title: string, messageType: ToastrMessageType,ToastrOptions: Partial<ToastrOptions>) {
        this.toastr[messageType](message, title,{
          positionClass: ToastrOptions.position,
        });
    }
}


export enum ToastrMessageType {
    Success = 'success',
    Error = 'error',
    Info = 'info',
    Warning = 'warning'
}

export enum   ToastrMessagePosition {
    TopRight = 'toast-top-right',
    TopLeft = 'toast-top-left',
    BottomRight = 'toast-bottom-right',
    BottomLeft = 'toast-bottom-left',
    TopCenter = 'toast-top-center',
    BottomCenter = 'toast-bottom-center'
}


export class ToastrOptions {
    messageType: ToastrMessageType;
    position: ToastrMessagePosition;
}