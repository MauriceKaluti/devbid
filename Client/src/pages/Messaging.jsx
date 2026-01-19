// src/pages/Messaging.jsx (or src/components/messaging/Messaging.jsx)
import React, { useEffect, useState } from 'react';
import { messageAPI } from '../api'; // Adjust path if needed

const Messaging = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [receiverId, setReceiverId] = useState(''); // User inputs receiver ID
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await messageAPI.getMessages(); // Fetches all or user-specific
        setMessages(res.data || []);
      } catch (err) {
        setError('Failed to load messages');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMessages();

    // Optional: Polling for new messages
    const interval = setInterval(fetchMessages, 10000); // Every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !receiverId) {
      setError('Please enter a message and receiver ID');
      return;
    }

    setSending(true);
    setError(null);

    try {
      await messageAPI.sendMessage({
        content: newMessage,
        receiver_id: receiverId,
      });

      setNewMessage('');
      // Refresh messages
      const res = await messageAPI.getMessages();
      setMessages(res.data || []);
    } catch (err) {
      setError('Failed to send message');
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-10 col-lg-8">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">Messaging</h4>
            </div>
            <div className="card-body d-flex flex-column" style={{ height: '60vh' }}>
              {error && <div className="alert alert-danger">{error}</div>}

              {loading ? (
                <p className="text-center">Loading messages...</p>
              ) : (
                <div className="flex-grow-1 overflow-auto mb-3">
                  {messages.length === 0 ? (
                    <p className="text-muted text-center">No messages yet. Start a conversation!</p>
                  ) : (
                    <div>
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`mb-3 p-3 rounded ${
                            msg.sender_id === /* current user id */ 'bg-primary text-white align-self-end'
                              ? 'bg-primary text-white ms-auto'
                              : 'bg-light'
                          }`}
                          style={{ maxWidth: '70%' }}
                        >
                          <small className="d-block text-muted">
                            From User {msg.sender_id} → To User {msg.receiver_id}
                          </small>
                          <p className="mb-0">{msg.content}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <form onSubmit={handleSendMessage} className="mt-auto">
                <div className="row g-2">
                  <div className="col-md-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Receiver User ID"
                      value={receiverId}
                      onChange={(e) => setReceiverId(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-7">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-2">
                    <button
                      type="submit"
                      className="btn btn-primary w-100"
                      disabled={sending}
                    >
                      {sending ? 'Sending...' : 'Send'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messaging;