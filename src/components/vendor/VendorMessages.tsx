import React, { useState } from 'react';
import { MessageSquare, Search, User, FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface VendorMessagesProps {
  messages: any[];
  onMarkAsRead: (messageId: string) => void;
}

const VendorMessages: React.FC<VendorMessagesProps> = ({ messages, onMarkAsRead }) => {
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.fromName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || message.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const unreadCount = messages.filter(m => !m.isRead).length;

  const getMessageIcon = (type: string) => {
    switch (type) {
      case 'inquiry':
        return <MessageSquare className="text-blue-600" size={20} />;
      case 'support':
        return <AlertCircle className="text-orange-600" size={20} />;
      case 'notification':
        return <CheckCircle className="text-green-600" size={20} />;
      default:
        return <MessageSquare className="text-gray-600" size={20} />;
    }
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      inquiry: 'Question client',
      support: 'Support',
      notification: 'Notification'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const handleMessageClick = (message: any) => {
    setSelectedMessage(message);
    if (!message.isRead) {
      onMarkAsRead(message.id);
    }
  };

  return (
    <div className="py-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Messages</h1>
          <p className="text-gray-600">
            Communiquez avec vos clients et l'équipe support
            {unreadCount > 0 && (
              <span className="ml-2 bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
                {unreadCount} non lu{unreadCount > 1 ? 's' : ''}
              </span>
            )}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Messages List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm">
              {/* Filters */}
              <div className="p-4 border-b border-gray-200">
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="text"
                      placeholder="Rechercher..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    />
                  </div>
                  
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  >
                    <option value="all">Tous les types</option>
                    <option value="inquiry">Questions clients</option>
                    <option value="support">Support</option>
                    <option value="notification">Notifications</option>
                  </select>
                </div>
              </div>

              {/* Messages */}
              <div className="max-h-96 overflow-y-auto">
                {filteredMessages.length > 0 ? (
                  <div className="divide-y divide-gray-200">
                    {filteredMessages.map((message) => (
                      <div
                        key={message.id}
                        onClick={() => handleMessageClick(message)}
                        className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                          selectedMessage?.id === message.id ? 'bg-blue-50 border-r-2 border-blue-600' : ''
                        } ${!message.isRead ? 'bg-blue-25' : ''}`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0 mt-1">
                            {getMessageIcon(message.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <p className={`text-sm font-medium truncate ${
                                !message.isRead ? 'text-gray-900' : 'text-gray-700'
                              }`}>
                                {message.fromName}
                              </p>
                              {!message.isRead && (
                                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                              )}
                            </div>
                            <p className={`text-sm truncate ${
                              !message.isRead ? 'text-gray-900 font-medium' : 'text-gray-600'
                            }`}>
                              {message.subject}
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs text-gray-500">{message.date}</span>
                              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                                {getTypeLabel(message.type)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center">
                    <MessageSquare className="mx-auto text-gray-400 mb-4" size={48} />
                    <p className="text-gray-600">Aucun message trouvé</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-2">
            {selectedMessage ? (
              <div className="bg-white rounded-lg shadow-sm">
                {/* Message Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        {getMessageIcon(selectedMessage.type)}
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">
                          {selectedMessage.subject}
                        </h2>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <User size={14} />
                            <span>{selectedMessage.fromName}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock size={14} />
                            <span>{selectedMessage.date}</span>
                          </div>
                          <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                            {getTypeLabel(selectedMessage.type)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Message Content */}
                <div className="p-6">
                  {selectedMessage.planId && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                      <div className="flex items-center space-x-2 mb-2">
                        <FileText className="text-blue-600" size={16} />
                        <span className="font-medium text-blue-900">Plan concerné</span>
                      </div>
                      <p className="text-blue-800">{selectedMessage.planTitle}</p>
                    </div>
                  )}

                  <div className="prose max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {selectedMessage.content}
                    </p>
                  </div>
                </div>

                {/* Response Section */}
                {selectedMessage.type === 'inquiry' && (
                  <div className="p-6 border-t border-gray-200 bg-gray-50">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Répondre</h3>
                    <div className="space-y-4">
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Tapez votre réponse..."
                      />
                      <div className="flex justify-end space-x-3">
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                          Brouillon
                        </button>
                        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                          Envoyer
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <MessageSquare className="mx-auto text-gray-400 mb-4" size={64} />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Sélectionnez un message
                </h3>
                <p className="text-gray-600">
                  Choisissez un message dans la liste pour le lire et y répondre
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Messages non lus</p>
                <p className="text-2xl font-bold text-red-600">{unreadCount}</p>
              </div>
              <MessageSquare className="text-red-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Questions clients</p>
                <p className="text-2xl font-bold text-blue-600">
                  {messages.filter(m => m.type === 'inquiry').length}
                </p>
              </div>
              <User className="text-blue-600" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Notifications</p>
                <p className="text-2xl font-bold text-green-600">
                  {messages.filter(m => m.type === 'notification').length}
                </p>
              </div>
              <CheckCircle className="text-green-600" size={32} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorMessages;