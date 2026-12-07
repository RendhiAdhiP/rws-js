export interface StandardPayload<T = unknown> {
    event: string;
    data: T;
    meta: Record<string, unknown>;
    error: null | {
        code: string;
        message: string;
    };
}
export interface RequestPayload<T = unknown> {
    event: string;
    data: T;
    meta: Record<string, unknown>;
    error: null;
}
export interface ErrorPayload {
    event: string;
    data: null;
    meta: Record<string, unknown>;
    error: {
        code: string;
        message: string;
    };
}
export interface RWSNotificationMeta {
    destination: string;
    channel: string;
    origin?: string;
}
export interface RWSPayload<T = unknown> {
    event: string;
    data: T;
    meta: Record<string, unknown>;
    error: null | {
        code: string;
        message: string;
    };
}
export interface DateGroup {
    label: string;
    notif: RWSPayload[];
}
export interface ChannelGroup {
    channel: string;
    total: number;
    total_is_read: number;
    total_unread: number;
    data: DateGroup[];
}
export interface GetNotificationsOldResponse {
    total: number;
    total_is_read: number;
    total_unread: number;
    data: ChannelGroup[];
}
export interface NotificationItem {
    id: string;
    title: string;
    message: string;
    is_read: boolean;
    link: string;
    link_mobile: string;
    delivered_at: string;
    template_notification_id: number | null;
    status: string | null;
    /** Daftar URL gambar, array kosong jika tidak ada */
    thumbnail: string[];
    is_urgent: boolean;
    /** Hanya ada di notification:list. null = hanya tampil di tab "semua" */
    channel?: string | null;
}
export interface NotificationChannel {
    /** "semua" atau sub-channel platform (desain, pesanan, informasi, verifikasi, pengerjaan, revisi, pembayaran, pelunasan) */
    channel: string;
    total_notif: number;
    total_unread: number;
}
export interface NotificationDateGroup {
    /** "Hari Ini", "Kemarin", "Sabtu, 2 November", "Sabtu, 2 November 2025" */
    label: string;
    data: NotificationItem[];
}
export interface NotificationPlatform {
    /** nama platform untuk request notification:channel, contoh: fe_regarmarket, fe_rfinance */
    destination: string;
    platform: string;
    icon: string;
    /** contoh: "terbaru 21.00", "terbaru 2 nov", "terbaru 2 nov 2025"; null jika belum ada notif */
    latest_label: string | null;
    total_notif: number;
    total_unread: number;
    channels: NotificationChannel[];
    /** tab aktif: "semua" di notification:list, sesuai request di notification:channel */
    channel: string;
    /** pagination tab aktif */
    page: number;
    limit: number;
    /** total item di tab aktif */
    total: number;
    has_more: boolean;
    data: NotificationDateGroup[];
}
export interface NotificationListData {
    total_notif: number;
    total_unread: number;
    data: NotificationPlatform[];
}
/** Response data notification:channel: struktur sama dengan list, data hanya berisi platform yang diminta. */
export type NotificationChannelPage = NotificationListData;
/** Payload lengkap yang dikirim server untuk notification:list. */
export type NotificationListResponse = StandardPayload<NotificationListData>;
/** Payload lengkap yang dikirim server untuk notification:channel. */
export type NotificationChannelResponse = StandardPayload<NotificationChannelPage>;
export interface ChatMeta {
    channel: string;
    topic_id: string;
    platform_admin?: string;
    platform_user?: string;
    [key: string]: unknown;
}
export interface ChatMessageItem {
    _id: string;
    chat_id: string;
    conversation_code?: string | null;
    sender_id: string;
    message?: string | null;
    image?: string | null;
    imageThumb?: string | null;
    ftp?: string | null;
    ftp_domain?: string | null;
    ftp_file_path?: string | null;
    ftp_file_path_thumb?: string | null;
    ftp_file_name?: string | null;
    created_at: string;
    updated_at: string;
}
export interface MessageGroup {
    label: string;
    messages: ChatMessageItem[];
}
export interface ChatRoom {
    _id: string;
    owner_id?: string;
    conversation_code: string;
    user_id: number | null;
    admin_id: number | null;
    meta: ChatMeta;
    is_active?: boolean;
    created_at: string;
    updated_at: string;
    messages: MessageGroup[];
    totalMessages?: number;
    lastMessage?: ChatMessageItem | null;
}
export interface GetNotificationsRequest {
    channels: string[];
    origin: string;
    user_unique_code: string;
    private: string;
    /** jumlah item halaman pertama per platform, default 10 (maks 50) */
    limit?: number;
}
export interface GetNotificationChannelRequest extends GetNotificationsRequest {
    /** destination platform, contoh: fe_regarmarket, fe_regarworks, fe_rfinance */
    platform: string;
    /** "semua" atau sub-channel (desain, pesanan, informasi, verifikasi, pengerjaan, revisi, pembayaran, pelunasan) */
    channel: string;
    page?: number;
}
export interface GetNotificationChannelOptions {
    channels: string[];
    userUniqueCode: string;
    platform: string;
    channel: string;
    page?: number;
    limit?: number;
}
export interface ChatResolveRequest {
    chat: {
        meta: {
            channel: string;
            topic_id: string;
            [key: string]: unknown;
        };
        user_id: number | string;
        admin_id?: number | string;
    };
    private: string;
}
export interface ChatSendRequest {
    chat: {
        chat_id: string;
        message: string;
        sender_id: string;
        image?: {
            buffer: ArrayBuffer;
            name: string;
        };
        notification?: {
            title?: string;
            link?: string;
            additional?: Record<string, unknown>;
        };
    };
}
export interface ChatDeleteRequest {
    message_id: string;
}
export interface RoomJoinRequest {
    room: string;
}
export interface RoomLeaveRequest {
    room: string;
}
export interface MarkReadRequest {
    user_id: string;
    origin: string;
}
export interface MarkAllReadRequest {
    user_id: string;
    notif_ids: string[];
    origin: string;
}
export interface MarkDeleteRequest {
    user_id: string;
    origin: string;
}
export interface ApiResponse {
    status: "success" | "fail" | "error";
    code: number;
    message: string;
    data: unknown | null;
}
