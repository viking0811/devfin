import { Injectable } from '@angular/core';
// import { AngularFireMessaging } from '@angular/fire/messaging';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MessagingService {

  currentMessage = new BehaviorSubject(null);

  constructor(
    // private messaging: AngularFireMessaging
  ) {
    // this.messaging.onMessage((payload: any) => {
    //   console.log('Message received. ', payload);
    //   this.currentMessage.next(payload);
    // });
  }

  requestPermission() {
    // this.messaging.requestPermission
    //   .subscribe(
    //     () => {
    //       console.log('Permission granted');
    //       this.messaging.getToken().then((token: any) => {
    //         console.log(token);
    //       });
    //     },
    //     (err: any) => {
    //       console.log('Unable to get permission to notify.', err);
    //     }
    //   );
  }
}
