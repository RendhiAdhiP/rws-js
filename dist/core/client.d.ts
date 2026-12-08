import { RWSConfig, ConnectionState, NotificationListData, NotificationChannelPage, ChatRoom, ChatResolveRequest, ChatSendRequest, ChatDeleteRequest, GetNotificationChannelOptions, MarkAllReadOptions, NotificationSyncOptions, ApiResponse, RWSEventName, RWSEventListener } from '../types';
export declare class RWSClient {
    private socket;
    private config;
    private authManager;
    private reconnectionManager;
    private eventHandler;
    private logger;
    private state;
    private joinedRooms;
    private destroyed;
    private connectPromise;
    private isBrowser;
    private pendingRequests;
    constructor(config: RWSConfig);
    get connectionState(): ConnectionState;
    get serverUrl(): string;
    get origin(): string;
    private setState;
    private cleanupSocket;
    private wrapPayload;
    private resolvePending;
    private rejectPending;
    private rejectAllPending;
    private request;
    connect(): Promise<void>;
    private handleReconnect;
    private rejoinRooms;
    disconnect(): Promise<void>;
    destroy(): Promise<void>;
    join(destination: string, channel: string, userUniqueCode?: string): void;
    leave(destination: string, channel: string, userUniqueCode?: string): void;
    leaveAll(): void;
    on<E extends RWSEventName>(event: E, listener: RWSEventListener<E>): () => void;
    off<E extends RWSEventName>(event: E, listener: RWSEventListener<E>): void;
    /**
     * Ringkasan semua platform (tab "semua", page 1).
     * Default memakai event notification:channel tanpa platform.
     */
    getNotifications(channels: string[], userUniqueCode: string, limit?: number): Promise<NotificationListData>;
    /**
     * @deprecated Memakai event lama notification:list. Gunakan getNotifications() / getNotificationsByChannel().
     * Response sama persis dengan getNotifications().
     */
    getNotificationsList(channels: string[], userUniqueCode: string, limit?: number): Promise<NotificationListData>;
    /**
     * Event utama notifikasi (notification:channel).
     * - tanpa platform  -> semua platform, tab "semua", page 1
     * - dengan platform -> satu platform, tab (channel) + page yang diminta
     * platform = NotificationPlatform.destination, channel = NotificationChannel.channel
     */
    getNotificationsByChannel(options: GetNotificationChannelOptions): Promise<NotificationChannelPage>;
    resolveChat(req: ChatResolveRequest): Promise<ChatRoom>;
    sendChat(req: ChatSendRequest): Promise<ChatRoom>;
    deleteChat(req: ChatDeleteRequest): Promise<ChatRoom>;
    /** sync opsional: lihat NotificationSyncOptions */
    markAsRead(notifId: string, userId: string, origin?: string, sync?: NotificationSyncOptions): Promise<ApiResponse>;
    /**
     * Tandai semua notif yang belum dibaca di platform/tab tertentu. BE yang mencari id-nya.
     * - tanpa platform -> semua platform
     * - dengan platform -> satu platform, channel (tab) default "semua"
     */
    markAllAsRead(options: MarkAllReadOptions): Promise<ApiResponse>;
    /** @deprecated kirim id satu per satu. Gunakan markAllAsRead({ channels, userUniqueCode, platform, channel }) */
    markAllAsRead(notifIds: string[], userId: string, origin?: string): Promise<ApiResponse>;
    /** sync opsional: lihat NotificationSyncOptions */
    markAsDelete(notifId: string, userId: string, origin?: string, sync?: NotificationSyncOptions): Promise<ApiResponse>;
    private toSyncRequest;
    private getHttpBaseUrl;
    private httpPost;
    setProjectToken(token: string): void;
    setOrigin(origin: string): void;
}
