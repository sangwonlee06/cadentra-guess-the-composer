export const REST_API_PREFIX = '/api';
export const REST_API_VERSION = 'v1';
export const REST_V1_PREFIX = `${REST_API_PREFIX}/${REST_API_VERSION}`;

export const RestV1Routes = {
  auth: {
    register: `${REST_V1_PREFIX}/auth/register`,
    login: `${REST_V1_PREFIX}/auth/login`
  },
  guestSessions: {
    create: `${REST_V1_PREFIX}/guest-sessions`
  },
  rooms: {
    create: `${REST_V1_PREFIX}/rooms`,
    byCode: (roomCode = ':roomCode') => `${REST_V1_PREFIX}/rooms/${roomCode}`,
    join: (roomCode = ':roomCode') => `${REST_V1_PREFIX}/rooms/${roomCode}/join`
  },
  matches: {
    byId: (gameId = ':gameId') => `${REST_V1_PREFIX}/matches/${gameId}`
  }
} as const;
