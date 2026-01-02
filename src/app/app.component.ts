import { Component } from '@angular/core';
import { AdminModule } from './admin/admin.module';
import { UIModule } from './ui/ui.module';
import { RouterModule } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner';
import { Toast, ToastrService } from 'ngx-toastr';
import { CustomToastrService, ToastrMessagePosition, ToastrMessageType } from './services/ui/custom-toastr.service';

@Component({
  selector: 'app-root',
  imports: [AdminModule, UIModule, RouterModule,NgxSpinnerModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'ETicaretClient';
  constructor(private toastrService:CustomToastrService) {
  //  toastrService.message('Başarılı!', 'işlem başarılı!',ToastrMessageType.Success,ToastrMessagePosition.BottomRight);
    toastrService.message('Başarılı!', 'işlem başarılı!',ToastrMessageType.Success,{
      messageType:ToastrMessageType.Success,
      position:ToastrMessagePosition.BottomRight
    });
    toastrService.message('Başarılı!', 'işlem başarılı!',ToastrMessageType.Warning ,{
      messageType:ToastrMessageType.Warning,
      position:ToastrMessagePosition.BottomRight
    });
    toastrService.message('Başarılı!', 'işlem başarılı!',ToastrMessageType.Info, {
      messageType:ToastrMessageType.Info,
      position:ToastrMessagePosition.BottomRight
    });
    toastrService.message('Başarılı!', 'işlem başarılı!',ToastrMessageType.Error, {
      messageType:ToastrMessageType.Error,
      position:ToastrMessagePosition.BottomRight
    });
  }
}
