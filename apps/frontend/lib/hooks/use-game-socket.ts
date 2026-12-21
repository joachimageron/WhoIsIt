import type {
  GameLobbyResponse,
  SocketJoinRoomRequest,
  SocketJoinRoomResponse,
  SocketLeaveRoomRequest,
  SocketUpdatePlayerReadyRequest,
  SocketUpdatePlayerReadyResponse,
  SocketPlayerJoinedEvent,
  SocketPlayerLeftEvent,
  SocketGameStartedEvent,
  SocketQuestionAskedEvent,
  SocketAnswerSubmittedEvent,
  SocketGuessResultEvent,
  SocketGameOverEvent,
} from "@whois-it/contracts";

import { useEffect, useCallback, useState } from "react";

import { getSocket, disconnectSocket } from "@/lib/socket";

export const useGameSocket = () => {
  const [socket] = useState(getSocket);

  useEffect(() => {
    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      disconnectSocket();
    };
  }, [socket]);

  const joinRoom = useCallback(
    (data: SocketJoinRoomRequest): Promise<SocketJoinRoomResponse> => {
      return new Promise((resolve) => {
        socket.emit("joinRoom", data, (response) => {
          resolve(response);
        });
      });
    },
    [socket],
  );

  const leaveRoom = useCallback(
    (data: SocketLeaveRoomRequest) => {
      return new Promise((resolve) => {
        socket.emit("leaveRoom", data, (response) => {
          resolve(response);
        });
      });
    },
    [socket],
  );

  const updatePlayerReady = useCallback(
    (
      data: SocketUpdatePlayerReadyRequest,
    ): Promise<SocketUpdatePlayerReadyResponse> => {
      return new Promise((resolve) => {
        socket.emit("updatePlayerReady", data, (response) => {
          resolve(response);
        });
      });
    },
    [socket],
  );

  const onLobbyUpdate = useCallback(
    (callback: (lobby: GameLobbyResponse) => void) => {
      socket.on("lobbyUpdate", callback);

      return () => {
        socket.off("lobbyUpdate", callback);
      };
    },
    [socket],
  );

  const onPlayerJoined = useCallback(
    (callback: (event: SocketPlayerJoinedEvent) => void) => {
      socket.on("playerJoined", callback);

      return () => {
        socket.off("playerJoined", callback);
      };
    },
    [socket],
  );

  const onPlayerLeft = useCallback(
    (callback: (event: SocketPlayerLeftEvent) => void) => {
      socket.on("playerLeft", callback);

      return () => {
        socket.off("playerLeft", callback);
      };
    },
    [socket],
  );

  const onGameStarted = useCallback(
    (callback: (event: SocketGameStartedEvent) => void) => {
      socket.on("gameStarted", callback);

      return () => {
        socket.off("gameStarted", callback);
      };
    },
    [socket],
  );

  const onQuestionAsked = useCallback(
    (callback: (event: SocketQuestionAskedEvent) => void) => {
      socket.on("questionAsked", callback);

      return () => {
        socket.off("questionAsked", callback);
      };
    },
    [socket],
  );

  const onAnswerSubmitted = useCallback(
    (callback: (event: SocketAnswerSubmittedEvent) => void) => {
      socket.on("answerSubmitted", callback);

      return () => {
        socket.off("answerSubmitted", callback);
      };
    },
    [socket],
  );

  const onGuessResult = useCallback(
    (callback: (event: SocketGuessResultEvent) => void) => {
      socket.on("guessResult", callback);

      return () => {
        socket.off("guessResult", callback);
      };
    },
    [socket],
  );

  const onGameOver = useCallback(
    (callback: (event: SocketGameOverEvent) => void) => {
      socket.on("gameOver", callback);

      return () => {
        socket.off("gameOver", callback);
      };
    },
    [socket],
  );

  return {
    socket,
    joinRoom,
    leaveRoom,
    updatePlayerReady,
    onLobbyUpdate,
    onPlayerJoined,
    onPlayerLeft,
    onGameStarted,
    onQuestionAsked,
    onAnswerSubmitted,
    onGuessResult,
    onGameOver,
  };
};
