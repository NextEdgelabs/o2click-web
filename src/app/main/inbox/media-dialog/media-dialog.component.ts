import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { AppService } from 'src/app/app.service';
import { API } from '../../../api';
import { InboxService } from '../inbox.service';

@Component({
  selector: 'app-media-dialog',
  templateUrl: './media-dialog.component.html',
  styleUrls: ['./media-dialog.component.scss'],
})
export class MediaDialogComponent implements OnInit {
  @Output() closeActivityAtDialog: EventEmitter<any> = new EventEmitter();
  caption: string = '';
  thumbnail: any;

  myHeaders = new Headers();
  formdata = new FormData();

  isLoading: boolean = false;
  isMessageSendLoading: boolean = false;
  showCaptionField: boolean = true;

  userDetail: any;
  selectedFileContent: any = [];
  selectedFileContent1st: any = null;
  selectedFileContentName: any = null;
  selectedFileContentExtension: any = null;
  defaultFileContent: any;

  constructor(
    public dialogRef: MatDialogRef<MediaDialogComponent>,
    private toastrService: ToastrService,
    public service: AppService,
    public appService: AppService,
    public inboxService: InboxService,

    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    dialogRef.disableClose = true;
    console.log(data);
    this.userDetail = JSON.parse(localStorage.getItem('O2-click-WEB')!);
  }
  ngOnInit(): void {
    this.displayAttachedFile();
  }
  close() {
    this.dialogRef.close();
    this.closeActivityAtDialog.emit(null);
  }

  async getThumbnailForVideo(videoUrl, name) {
    let fileName = name.split('.').slice(0, -1).join('.');
    console.log(fileName)
    const video = document.createElement('video');
    const canvas = document.createElement('canvas');
    video.style.display = 'none';
    canvas.style.display = 'none';

    // Trigger video load
    await new Promise<void>((resolve, reject) => {
      video.addEventListener('loadedmetadata', () => {
        video.width = video.videoWidth;
        video.height = video.videoHeight;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        // Seek the video to 25%
        video.currentTime = video.duration * 0.25;
      });
      video.addEventListener('seeked', () => resolve());
      video.src = videoUrl;
      console.log(video);
    });

    // Draw the thumbnailz
    canvas
      .getContext('2d')!
      .drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
    const dataBlob = await new Promise((resolve) =>
      canvas.toBlob(
        (blob) =>
          resolve(
            new File([blob as BlobPart], `${fileName}.png`, {
              type: 'image/jpeg',
            })
          ),
        'image/png'
      )
    );
    console.log(dataBlob);
    this.thumbnail = dataBlob;
  }

  displayAttachedFile() {
    this.selectedFileContent1st = this.data.source['doc'];
    console.log(this.selectedFileContent1st);
    console.log(this.defaultFileContent);
    this.selectedFileContentName = this.selectedFileContent1st['name'];

    this.selectedFileContentExtension = String(
      this.selectedFileContent1st['name']
    ).split('.')[
      String(this.selectedFileContent1st['name']).split('.').length - 1
    ];

    var reader = new FileReader();
    reader.onload = (event1: any) => {
      this.defaultFileContent = event1.target.result;
      // console.log(this.defaultFileContent);
    };
    reader.readAsDataURL(this.selectedFileContent1st);
    console.log(this.selectedFileContent1st);
    if (this.selectedFileContentExtension == 'mp4') {
      let file = this.data.source['doc'];
      const fileUrl = URL.createObjectURL(file);
      this.getThumbnailForVideo(fileUrl, this.selectedFileContentName);
    }
  }

  async sendMessage() {
    this.isMessageSendLoading = true;

    // if (this.caption == '') {
    //   // return false;
    // }
    let contentType = 'Image';
    if (this.selectedFileContentExtension == 'mp3') {
      contentType = 'Audio';
    } else if (this.selectedFileContentExtension == 'mp4') {
      contentType = 'Video';
    } else if (
      this.selectedFileContentExtension == 'doc' ||
      this.selectedFileContentExtension == 'pdf' ||
      this.selectedFileContentExtension == 'docx' ||
      this.selectedFileContentExtension == 'csv' ||
      this.selectedFileContentExtension == 'xls' ||
      this.selectedFileContentExtension == 'ods' ||
      this.selectedFileContentExtension == 'xlsx'
    ) {
      contentType = 'Document';
    }
    if (this.selectedFileContent1st != null) {
      this.formdata.set('url', this.selectedFileContent1st);
    }
    let content: any = {
      type: contentType,
      docName: this.selectedFileContentName ?? '',
      text: this.caption,
    };

    this.formdata.set('thumbnail', this.thumbnail);
    this.formdata.set('sender', this.userDetail['userId']);
    this.formdata.set('sentBy', this.userDetail['role']);
    this.formdata.set('workOrderId', this.data['source']['workOrderId']);
    this.formdata.set('content', JSON.stringify(content));

    this.myHeaders.set(
      'Authorization',
      `Bearer ${this.userDetail['accessToken']}`
    );
    var requestOptions: RequestInit = {
      method: 'POST',
      headers: this.myHeaders,
      body: this.formdata,
      redirect: 'follow',
    };
    let URL: any;
    URL = `${API.domain + API.endPoint.createNewMessage}`;
    try {
      fetch(URL, requestOptions)
        .then((result) => {
          if (result) {
            let data = result.json();
            data.then((res) => {
              if (res['success']) {
                this.isMessageSendLoading = false;
                this.dialogRef.close();
                this.caption = '';
              } else {
                this.isMessageSendLoading = false;
                this.showWarningToaster('Unable to send message.', 'Warning');
              }
            });
          }
        })
        .catch((error) => {
          this.showWarningToaster('Unable to send message.', 'Warning');
          this.isMessageSendLoading = false;
          console.log('error', error);
        });

      return;
    } catch (error) {
      this.showWarningToaster('Unable to send message.', 'Warning');
      this.isMessageSendLoading = false;
    }
    return;
  }
  showWarningToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.warning(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
  showSuccessToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.success(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
  showErrorToaster(message: string | undefined, title: string | undefined) {
    this.toastrService.error(message, title, {
      titleClass: 'titleClass',
      messageClass: 'messageClass',
    });
  }
}
