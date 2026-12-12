/**
 * The current state of API activity, as shown by the sync indicator.
 */
export enum ApiActivityState {
  Idle = 'idle',
  Syncing = 'syncing',
  Success = 'success',
  Error = 'error',
  Offline = 'offline',
  Pending = 'pending'
}
