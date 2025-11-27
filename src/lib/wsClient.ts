// Mock WebSocket client for real-time messaging features
// Simulates WebSocket events without actual WebSocket connection

type EventType = 'message.new' | 'message.delivered' | 'message.read' | 'typing.start' | 'typing.stop' | 'conversation.updated';

type EventHandler = (payload: any) => void;

class MockWebSocketClient {
    private handlers: Map<EventType, Set<EventHandler>> = new Map();
    private connected: boolean = false;

    connect() {
        if (this.connected) return;

        this.connected = true;
        console.log('[WS] Mock WebSocket connected');

        // Simulate random typing indicators
        this.startRandomTyping();
    }

    disconnect() {
        this.connected = false;
        console.log('[WS] Mock WebSocket disconnected');
    }

    on(event: EventType, handler: EventHandler) {
        if (!this.handlers.has(event)) {
            this.handlers.set(event, new Set());
        }
        this.handlers.get(event)!.add(handler);
    }

    off(event: EventType, handler: EventHandler) {
        const handlers = this.handlers.get(event);
        if (handlers) {
            handlers.delete(handler);
        }
    }

    emit(event: EventType, payload: any) {
        const handlers = this.handlers.get(event);
        if (handlers) {
            handlers.forEach(handler => handler(payload));
        }
    }

    // Simulate message delivery status updates
    simulateMessageDelivery(messageId: string, conversationId: string) {
        setTimeout(() => {
            this.emit('message.delivered', { messageId, conversationId });
        }, 1000);

        setTimeout(() => {
            this.emit('message.read', { messageId, conversationId });
        }, 3000);
    }

    // Simulate typing indicators
    simulateTyping(conversationId: string, senderName: string) {
        this.emit('typing.start', { conversationId, senderName });

        setTimeout(() => {
            this.emit('typing.stop', { conversationId });
        }, 3000);
    }

    // Simulate new incoming message
    simulateIncomingMessage(conversationId: string, message: any) {
        this.emit('message.new', { conversationId, message });
    }

    // Simulate conversation updates
    simulateConversationUpdate(conversationId: string, updates: any) {
        this.emit('conversation.updated', { conversationId, updates });
    }

    private startRandomTyping() {
        // Randomly simulate typing indicators every 30-60 seconds
        const scheduleNext = () => {
            if (!this.connected) return;

            const delay = 30000 + Math.random() * 30000; // 30-60 seconds
            setTimeout(() => {
                const conversations = ['conv_1', 'conv_2', 'conv_3'];
                const randomConv = conversations[Math.floor(Math.random() * conversations.length)];
                const names = ['Sarah M.', 'James K.', 'David L.'];
                const randomName = names[Math.floor(Math.random() * names.length)];

                this.simulateTyping(randomConv, randomName);
                scheduleNext();
            }, delay);
        };

        scheduleNext();
    }
}

// Export singleton instance
export const wsClient = new MockWebSocketClient();

// Auto-connect on import
if (typeof window !== 'undefined') {
    wsClient.connect();
}
