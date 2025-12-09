/* eslint-disable prettier/prettier */
// import SocketIOClient from 'socket.io-client';
// import { io } from 'socket.io-client';

// const connectionConfig = {
//     transports: ['websocket'],
// };

// export const socket = io('https://diverx.paulbarberapp.com', connectionConfig);

import { io } from "socket.io-client";

let socket: any;

const socketUrl = ("https://api.mylodge.cloud");
// const socketUrl = ("http://localhost:3001");

export const initiateSocket = (userId: any, bookingId: any) => {
    if (!socket) {
        socket = io(socketUrl, {
            transports: ["websocket"],
            // withCredentials: true,
        });

        socket.on("connect", () => {
            console.log("Connected to socket server:", socket.id);
            socket.emit("joinThreads", userId, bookingId);
        });
    }
};

export const getSocket = () => socket;

export const sendMessage = (data: any) => {
    if (socket) socket.emit("sendMessage", data);
};

export const subscribeToNewMessages = (cb: any) => {
    if (!socket) return () => { };
    socket.on("newMessage", cb);

    return () => socket.off("newMessage", cb);
};

export const disconnectSocket = () => {
    if (socket) socket.disconnect();
    socket = null;
};
