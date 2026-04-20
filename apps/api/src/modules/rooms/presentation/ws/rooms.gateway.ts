import { RoomEvents, type JoinRoomSocketPayload, type SocketErrorPayload, WS_V1_NAMESPACES } from '@cadentra/contracts/ws/v1';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import type { Socket } from 'socket.io';

@WebSocketGateway({
  namespace: WS_V1_NAMESPACES.rooms,
  cors: {
    origin: true,
    credentials: true
  }
})
export class RoomsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(RoomsGateway.name);

  handleConnection(client: Socket): void {
    this.logger.debug(`Room socket connected: ${client.id}`);
  }

  handleDisconnect(client: Socket): void {
    this.logger.debug(`Room socket disconnected: ${client.id}`);
  }

  @SubscribeMessage(RoomEvents.joinRequest)
  handleJoinRequest(@ConnectedSocket() client: Socket, @MessageBody() _payload: JoinRoomSocketPayload): void {
    const errorPayload: SocketErrorPayload = {
      code: 'NOT_IMPLEMENTED',
      message: 'Live room join handling is intentionally deferred to Phase 1.'
    };

    client.emit(RoomEvents.error, errorPayload);
  }
}
