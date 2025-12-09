import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent, NavController } from '@ionic/angular';
import * as moment from 'moment';
import { CommonService } from 'src/app/common.service';
import { ServiceService } from 'src/app/service.service';
import { disconnectSocket, initiateSocket, sendMessage, subscribeToNewMessages, } from 'src/app/utils';
import { v4 as uuidv4 } from "uuid";

@Component({
  standalone: false,
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
})
export class ChatPage implements OnInit {
  @ViewChild(IonContent, { static: false }) content: IonContent | any;
  textHere: any = '';
  userDetail: any;
  allMessage: any = []
  supportData: any = [];
  moment: any = moment;
  bookingId: any;
  messagesData: any = [];
  threads: any = {}

  constructor(
    private navCtrl: NavController,
    private common: CommonService,
    private service: ServiceService,
    private route: ActivatedRoute,
  ) {
    this.route.queryParams.subscribe((params: any) => {
      this.bookingId = params.bookingId;

      if (this.bookingId) {
        // this.threadsIdMessages();
        this.bookingIdThread();
      }
    });

    const userDetail = localStorage.getItem('userDetail')
    if (userDetail) {
      this.userDetail = JSON.parse(userDetail)
      initiateSocket(this.userDetail._id, this.bookingId);
    }

    subscribeToNewMessages((message: any) => {
      if (message.tempId) {
        this.messagesData.push(this.normalizeMessage(message))
        this.content.scrollToBottom(0)
        // const index = this.messagesData.findIndex((m: any) => m.tempId === message.tempId);
        // if (index !== -1) {
        //   this.messagesData[index] = this.normalizeMessage(message);
        // }
      }
    });
  }

  ngOnInit() {
    // socket.on('connect', () => {
    //   socket.emit('join', `${this.userDetail._id}admin`);
    // });
  }

  ionViewWillEnter() {
    // this.getSupport(true)
    // this.thread();
  }

  ionViewWillLeave() {
    disconnectSocket();
  }

  normalizeMessage = (msg: any) => ({
    _id: msg._id || msg.tempId,
    thread: msg.thread,
    // sender: msg.sender,
    sender: { _id: msg.sender },
    content: msg.content,
    createdAt: new Date(msg.createdAt),
    tempId: msg.tempId,
  });

  thread() {
    this.common.showLoading();
    this.service.thread().subscribe(
      (res: any) => {
        this.common.hideLoading();

        // this.propertyData = res.data.properties;
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  threadsIdMessages(id: any) {
    this.common.showLoading();
    this.service.threadsIdMessages(id).subscribe(
      (res: any) => {
        this.common.hideLoading();
        this.messagesData = res.data;
        this.content.scrollToBottom(0)
        // this.common.presentToaster(res?.message)
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );
  }

  bookingIdThread() {
    this.common.showLoading();
    this.service.bookingIdThread('', this.bookingId).subscribe(
      async (res: any) => {
        this.common.hideLoading();
        if (res?.success) {
          this.threads = res?.data
          this.threadsIdMessages(res?.data._id)
        }
      },
      (err) => {
        this.common.hideLoading();
        console.log(err);
        this.common.presentToaster(err?.error?.message);
      }
    );

  }


  createChat() {
    const tempId = uuidv4();
    const payloads = {
      tempId,
      thread: this.threads._id,
      sender: { _id: this.userDetail._id, },
      content: this.textHere,
      createdAt: moment(new Date()).format(),
      isOptimistic: true,
    }
    // this.messagesData.push(payloads)

    try {
      sendMessage({
        tempId,
        threadId: this.threads._id,
        senderId: this.userDetail._id,
        content: this.textHere,
      });
    } catch (err) {
      console.error("Send failed", err);
      // setMessages((prev) => prev.filter((m) => m.tempId !== tempId));
    } finally {
      this.content.scrollToBottom(0)
      this.textHere = ''
      // setIsSending(false);
    }
  };

  goBack() {
    this.navCtrl.back();
  }

  send() {
  }



}
