import { Injectable } from '@angular/core';
declare var alertify: any;

@Injectable({
  providedIn: 'root'
})
export class AlertifyService {

  constructor() { }
  message(message: string, options: Partial< AlertfyOptions>) {
    alertify.set('notifier','delay', options.delay );
    alertify.set('notifier','position', options.position );
    const msg = alertify[options.messageType](message);
    if(options.dismissOthers){
      msg.dismissOthers();  
    }
    }
    dismiss(){
      alertify.dismissAll()
    }
}

export class AlertfyOptions{
  messageType : messageType = messageType.message;
  position : Position = Position.BottomRight;
  delay : number  = 3;
  dismissOthers : boolean = false;
}


export enum messageType {
  success = 'success',
  error = 'error',
  warning = 'warning',
  notify = 'notify',
  message = 'message',
}


export enum Position 
{
  TopCenter = 'top-center',
  TopLeft = 'top-left',
  TopRight = 'top-right',
  BottomCenter = 'bottom-center',
  BottomLeft = 'bottom-left',
  BottomRight = 'bottom-right'
}
