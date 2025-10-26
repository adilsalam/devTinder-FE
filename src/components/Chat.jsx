import React, { useEffect, useState } from "react";
import { createSocketConnection } from "../utils/socket";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const { toUserId } = useParams();
  const user = useSelector((store) => store.user);
  const userId = user?._id;

  const fetchMessages = async () => {
    const data = await axios.get(BASE_URL + "/chat/" + toUserId, {
      withCredentials: true,
    });
    // console.log(data?.data?.messages);

    const chatMessages = data?.data?.messages.map((message) => {
      return { firstName: message?.senderId?.firstName, text: message?.text };
    });
    setMessages(chatMessages);
  };

  useEffect(() => {
    fetchMessages();
  });

  useEffect(() => {
    if (!user) return;

    const socket = createSocketConnection();
    socket.emit("joinChat", { firstName: user?.firstName, userId, toUserId });

    socket.on("messageReceived", ({ firstName, text }) => {
      // console.log(firstName + " : " + text);
      setMessages((messages) => [...messages, { firstName, text }]);
    });

    return () => {
      socket.disconnect();
    };
  }, [userId, toUserId]);

  const sendMessage = () => {
    const socket = createSocketConnection();
    socket.emit("sendMessage", {
      firstName: user?.firstName,
      userId,
      toUserId,
      text: newMessage,
    });
    setNewMessage("");
  };

  return (
    <div className="mx-auto w-1/2 border border-gray-400 m-5 h-[70vh] flex flex-col">
      <p className="text-2xl font-bold border-b border-gray-400 p-4">Chat</p>
      <div className="p-4 flex-1 overflow-y-scroll">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={
              "chat " +
              (user.firstName === msg?.firstName ? "chat-end" : "chat-start")
            }
          >
            <div className="chat-header">
              {msg?.firstName}
              <time className="text-xs opacity-50">2 hours ago</time>
            </div>
            <div className="chat-bubble">{msg?.text}</div>
            <div className="chat-footer opacity-50">Seen</div>
          </div>
        ))}
      </div>
      <div className=" border-t border-gray-400 p-4 flex">
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          type="text"
          className="border border-green-200 rounded-md flex-1 p-2"
        />
        <button
          onClick={() => sendMessage()}
          className="bg-green-200 text-black rounded-md px-4 py-2 mx-2"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
