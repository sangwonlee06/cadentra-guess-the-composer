import { GameEvents, type SocketErrorPayload, type StartGameSocketPayload, type SubmitAnswerSocketPayload, WS_V1_NAMESPACES } from '@cadentra/contracts/ws/v1';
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
  namespace: WS_V1_NAMESPACES.game,
  cors: {
    origin: true,
    credentials: true
  }
})
export class GameGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(GameGateway.name);

  handleConnection(client: Socket): void {
    this.logger.debug(`Game socket connected: ${client.id}`);
  }

  handleDisconnect(client: Socket): void {
    this.logger.debug(`Game socket disconnected: ${client.id}`);
  }

  @SubscribeMessage(GameEvents.hostStartRequest)
  handleHostStart(@ConnectedSocket() client: Socket, @MessageBody() _payload: StartGameSocketPayload): void {
    const errorPayload: SocketErrorPayload = {
      code: 'NOT_IMPLEMENTED',
      message: 'Game start handling is intentionally deferred to Phase 2.'
    };

    client.emit(GameEvents.error, errorPayload);
  }

  @SubscribeMessage(GameEvents.answerSubmitRequest)
  handleAnswerSubmission(@ConnectedSocket() client: Socket, @MessageBody() _payload: SubmitAnswerSocketPayload): void {
    const errorPayload: SocketErrorPayload = {
      code: 'NOT_IMPLEMENTED',
      message: 'Answer submission handling is intentionally deferred to Phase 2.'
    };

    client.emit(GameEvents.error, errorPayload);
  }
}
