import { Database } from "../../../database.types";

export const ORDER_STATUS = {
    PENDING_INTAKE: 'pending_intake',
    INTAKE_COMPLETE: 'intake_complete',
    LYRICS_READY: 'lyrics_ready',
    LYRICS_APPROVED: 'lyrics_approved',
    LYRICS_REVISION_REQUESTED: 'lyrics_revision_requested',
    LYRICS_REVISION_READY: 'lyrics_revision_ready',
    SONG_READY: 'song_ready',
    SONG_APPROVED: 'song_approved',
    SONG_REVISION_REQUESTED: 'song_revision_requested',
    SONG_REVISION_READY: 'song_revision_ready',
    VIDEO_READY: 'video_ready',
    VIDEO_APPROVED: 'video_approved',
    VIDEO_REVISION_REQUESTED: 'video_revision_requested',
    VIDEO_REVISION_READY: 'video_revision_ready',
    IN_PRODUCTION: 'in_production',
    DELIVERED: 'delivered'
} as const;

export type OrderStatusType = Database['public']['Enums']['order_status'];

// export const ORDER_STATUSES: OrderStatusType[] = [
//     ORDER_STATUS.PENDING_INTAKE,
//     ORDER_STATUS.INTAKE_COMPLETE,
//     ORDER_STATUS.LYRICS_READY,
//     ORDER_STATUS.LYRICS_APPROVED,
//     ORDER_STATUS.LYRICS_REVISION_REQUESTED,
//     ORDER_STATUS.LYRICS_REVISION_READY,
//     ORDER_STATUS.SONG_READY,
//     ORDER_STATUS.SONG_APPROVED,
//     ORDER_STATUS.SONG_REVISION_REQUESTED,
//     ORDER_STATUS.SONG_REVISION_READY,
//     ORDER_STATUS.VIDEO_READY,
//     ORDER_STATUS.VIDEO_APPROVED,
//     ORDER_STATUS.VIDEO_REVISION_REQUESTED,
//     ORDER_STATUS.VIDEO_REVISION_READY,
//     ORDER_STATUS.IN_PRODUCTION,
//     ORDER_STATUS.DELIVERED
// ];

export const ORDER_STATUS_LABELS: Record<OrderStatusType, string> = {
  pending_intake: 'Pending Intake',
  intake_complete: 'Intake Complete',
  lyrics_ready: 'Lyrics Ready',
  lyrics_approved: 'Lyrics Approved',
  lyrics_revision_requested: 'Lyrics Revision Requested',
  lyrics_revision_ready: 'Lyrics Revision Ready',
  song_ready: 'Song Ready',
  song_approved: 'Song Approved',
  song_revision_requested: 'Song Revision Requested',
  song_revision_ready: 'Song Revision Ready',
  video_ready: 'Video Ready',
  video_approved: 'Video Approved',
  video_revision_requested: 'Video Revision Requested',
  video_revision_ready: 'Video Revision Ready',
  in_production: 'In Production',
  delivered: 'Delivered'
};

export const ORDER_STATUS_COLORS: Record<OrderStatusType, string> = {
  pending_intake: 'amber',
  intake_complete: 'gold',
  lyrics_ready: 'gold',
  lyrics_approved: 'gold',
  lyrics_revision_requested: 'rose',
  lyrics_revision_ready: 'gold',
  song_ready: 'gold',
  song_approved: 'gold',
  song_revision_requested: 'rose',
  song_revision_ready: 'gold',
  video_ready: 'gold',
  video_approved: 'sage',
  video_revision_requested: 'rose',
  video_revision_ready: 'gold',
  in_production: 'rose',
  delivered: 'sage'
};