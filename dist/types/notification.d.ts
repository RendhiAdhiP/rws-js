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
    /** Tab (mapping) di list/channel & notification:new. null = hanya tampil di tab "semua" */
    channel?: string | null;
    /** Hanya di notification:new: destination platform (= NotificationPlatform.destination) */
    destination?: string;
    /** Hanya di notification:new: label platform, mis. "RFinance" */
    platform?: string;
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
    /** filter status baca data tab aktif (count/badge tidak terpengaruh) */
    read_status: NotificationReadStatus;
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
    /** destination platform, contoh: fe_regarmarket, fe_regarworks, fe_rfinance. Kosong = semua platform (tab "semua", page 1) */
    platform?: string;
    /** "semua" atau sub-channel (desain, pesanan, informasi, verifikasi, pengerjaan, revisi, pembayaran, pelunasan) */
    channel?: string;
    page?: number;
    /** default "all" */
    read_status?: NotificationReadStatus;
}
export type NotificationReadStatus = "all" | "read" | "unread";
export interface GetNotificationChannelOptions {
    channels: string[];
    userUniqueCode: string;
    /** kosong = semua platform (tab "semua", page 1) */
    platform?: string;
    /** default "semua" (hanya dipakai jika platform diisi) */
    channel?: string;
    page?: number;
    limit?: number;
    /** filter data: "all" (default) | "read" | "unread" */
    readStatus?: NotificationReadStatus;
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
/**
 * Opsional di markAsRead / markAllAsRead / markAsDelete.
 * Jika diisi, setelah aksi BE mengirim data terbaru lewat event notification:channel
 * (listener SDK: "notification_channel") ke room private user -> tidak perlu fetch ulang.
 * Response sync punya meta.source = "read" | "read-all" | "delete".
 */
export interface NotificationSyncOptions {
    /** channel mentah; wajib untuk markAsRead / markAsDelete, di markAllAsRead default ikut channels-nya */
    channels?: string[];
    /** tab yang sedang dibuka; kosong = ringkasan semua platform */
    platform?: string;
    channel?: string;
    page?: number;
    limit?: number;
    readStatus?: NotificationReadStatus;
    /** untuk mencocokkan response (meta.request_id) */
    requestId?: string;
}
export interface NotificationSyncRequest {
    request_id?: string;
    channels?: string[];
    platform?: string;
    channel?: string;
    page?: number;
    limit?: number;
    read_status?: NotificationReadStatus;
}
export interface MarkReadRequest {
    user_id: string;
    origin: string;
    sync?: NotificationSyncRequest;
}
export interface MarkAllReadRequest {
    user_id: string;
    /** @deprecated cara lama: kirim id satu per satu. Gunakan channels + platform + channel */
    notif_ids?: string[];
    origin: string;
    /** channel mentah (sama dengan saat get notif) */
    channels?: string[];
    /** NotificationPlatform.destination; kosong = semua platform */
    platform?: string;
    /** tab mapping, default "semua" */
    channel?: string;
    sync?: NotificationSyncRequest;
}
export interface MarkAllReadOptions {
    /** channel mentah (sama dengan yang dikirim ke getNotifications) */
    channels: string[];
    userUniqueCode: string;
    /** NotificationPlatform.destination; kosong = semua platform */
    platform?: string;
    /** NotificationChannel.channel; default "semua" (hanya dipakai jika platform diisi) */
    channel?: string;
    origin?: string;
    /** opsional: broadcast data terbaru via notification:channel setelah read-all */
    sync?: NotificationSyncOptions;
}
export interface MarkDeleteRequest {
    user_id: string;
    origin: string;
    sync?: NotificationSyncRequest;
}
export interface ApiResponse {
    status: "success" | "fail" | "error";
    code: number;
    message: string;
    data: unknown | null;
}
