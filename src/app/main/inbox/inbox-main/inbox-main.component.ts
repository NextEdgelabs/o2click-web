import { Component, OnInit } from '@angular/core';
import { DropDownItem } from '../../1component/dropdown/dropdown.component';
@Component({
  selector: 'app-inbox-main',
  templateUrl: './inbox-main.component.html',
  styleUrls: ['./inbox-main.component.scss']
})
export class InboxMainComponent implements OnInit {
  isLoading: boolean = true;

  dropDownItem: Array<DropDownItem> = [
    {
      label: 'Edit',
      value: 'Edit',
      prefixIcon: '../../../assets/img/user.png',
      suffixText: '',
      defaultSelected: false,
    },

    {
      label: 'reply',
      value: 'reply',
      prefixIcon: '../../../assets/img/setting.png',
      suffixText: '',
      defaultSelected: false,
    },

    {
      label: 'delete',
      value: 'delete',
      prefixIcon: '../../../assets/img/logout.png',
      suffixText: '',
      defaultSelected: false,
      isSeperator: true,
    },
  ];
  dropDownStyle: any = {
    width: '200px',
  };
  suffixStyle: any = {
    'background-color': '#1cbb8c',
    color: '#00000',
  };

  listOfMessages: any = [
    {
      type: 'text',
      content: 'What do you want know more about consultation services ? ',
      sender: '123',
      dateTime: new Date(),
    },
    {
      type: 'text',
      content: 'Hi how are you?',
      sender: '234',
      dateTime: new Date(),
    },
    {
      type: 'audio',
      content: 'https://printent.s3.ap-south-1.amazonaws.com/audio_1.mp3',
      sender: '123',
      dateTime: new Date(),
    },
    {
      type: 'text',
      content: 'Hi how are you?',
      sender: '234',
      dateTime: new Date(),
    },
    {
      type: 'image',
      content: 'https://printent.s3.ap-south-1.amazonaws.com/Screenshot%20%281%29.png',
      sender: '123',
      dateTime: new Date(),
    },
    {
      type: 'text',
      content: 'Hi how are you?',
      sender: '234',
      dateTime: new Date(),
    },
  ];
  constructor() { }

  ngOnInit(): void {
  }
  callBackHandler(event: any) {
    //console.log(event);
    switch (event) {
      case 'Profile':
        // this.gotoMyProfile();
        break;
      case 'Notification':
        // this.gotoMyNotification();
        break;
      case 'Logout':
        localStorage.removeItem('O2-click-WEB');
        break;

      default:
        break;
    }
  }


}
