import React from 'react';
import { Search, Plus, Phone, Video, MoreVertical, FileText, Download, Send } from 'lucide-react';
import Card from '../components/Card';
import './Chats.css';

const recentChats = [
  { id: 1, name: 'Dr. Anya Sharma', message: 'Quantum Physics Doubt', time: '12:28 PM', avatar: 'https://ui-avatars.com/api/?name=Anya+Sharma&background=0D8ABC&color=fff', active: true },
  { id: 2, name: 'Mr. Lee', message: 'Assignment Help', time: '11:45 AM', avatar: 'https://ui-avatars.com/api/?name=Mr+Lee&background=E53E3E&color=fff', active: false },
  { id: 3, name: 'Prof. Michael Chen', message: 'History Project', time: 'Yesterday', avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=D69E2E&color=fff', active: true },
  { id: 4, name: 'Study Group - Grade 6', message: '5 members', time: 'Yesterday', avatar: 'https://ui-avatars.com/api/?name=Study+Group&background=38A169&color=fff', isGroup: true },
  { id: 5, name: 'Ms. Sarah Johnson', message: 'Math Problem', time: '2 days ago', avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=805AD5&color=fff', active: true }
];

export default function Chats() {
  return (
    <div className="view-container">
      <div className="chats-layout">
        
        {/* Chats Sidebar */}
        <Card className="chats-sidebar">
          <div className="chat-type-switcher">
            <button className="switcher-btn active">Direct</button>
            <button className="switcher-btn">Group</button>
            <button className="switcher-btn">Class</button>
          </div>
          
          <div className="chats-header-row">
            <h3>Recent Chats</h3>
            <button className="icon-btn"><Plus size={18} /></button>
          </div>
          
          <div className="chats-list">
            {recentChats.map((chat, idx) => (
              <div key={chat.id} className={`chat-list-item ${idx === 0 ? 'active' : ''}`}>
                <div className="mentor-avatar">
                  <img src={chat.avatar} alt={chat.name} />
                  {!chat.isGroup && <span className={`status-dot ${chat.active ? 'online' : 'away'}`}></span>}
                </div>
                <div className="chat-list-info">
                  <div className="chat-list-top">
                    <h5 className="chat-list-name">{chat.name}</h5>
                    <span className="chat-list-time">{chat.time}</span>
                  </div>
                  <p className="chat-list-msg">{chat.message}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="btn btn-ghost w-100 mt-auto">View All Chats</button>
        </Card>
        
        {/* Active Chat Window */}
        <Card className="active-chat">
          <div className="active-chat-header">
            <div className="chat-user-info">
              <div className="mentor-avatar">
                <img src={recentChats[0].avatar} alt="User" />
                <span className="status-dot online"></span>
              </div>
              <div>
                <h4>Dr. Anya Sharma</h4>
                <span className="status-text online">Online</span>
              </div>
            </div>
            <div className="chat-window-actions">
              <button className="icon-btn"><Phone size={18} /></button>
              <button className="icon-btn"><Video size={18} /></button>
              <button className="icon-btn"><MoreVertical size={18} /></button>
            </div>
          </div>
          
          <div className="chat-messages-area">
            <div className="chat-bubble-row received">
              <img src={recentChats[0].avatar} alt="User" className="msg-avatar" />
              <div className="bubble-wrapper">
                <div className="chat-bubble">
                  Hello, this contics and awent your student?
                </div>
                <span className="msg-time-inline">12:22 PM</span>
              </div>
            </div>
            
            <div className="chat-bubble-row sent">
              <div className="bubble-wrapper">
                <div className="chat-bubble primary">
                  Yes ma'am, I wanted to ask about the uncertainty principle.
                </div>
                <span className="msg-time-inline">12:30 PM</span>
              </div>
            </div>
            
            <div className="chat-bubble-row received">
              <img src={recentChats[0].avatar} alt="User" className="msg-avatar" />
              <div className="bubble-wrapper">
                <div className="chat-bubble">
                  Sure! Let me explain it in detail.
                </div>
                <div className="file-attachment">
                  <div className="file-icon"><FileText size={24} color="#EF4444" /></div>
                  <div className="file-info">
                    <h5>Uncertainty Principle Explained</h5>
                    <span>PDF Document • 2.4 MB</span>
                  </div>
                  <button className="icon-btn download-btn"><Download size={16} /></button>
                </div>
                <span className="msg-time-inline">12:32 PM</span>
              </div>
            </div>
          </div>
          
          <div className="chat-input-area chat-main-input">
            <input type="text" placeholder="Type a message..." className="chat-input" />
            <button className="send-btn"><Send size={18} /></button>
          </div>
        </Card>
      </div>
    </div>
  );
}
