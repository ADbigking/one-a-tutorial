import { Button } from "@radix-ui/themes";
import React, { useEffect } from "react";
import { useConnect, useConnection } from "wagmi";
import { config } from "../providers";
interface ConnectcompoentProps {
  onconnect?: () => void;
}

const Connectcompoent = ({ onconnect }: ConnectcompoentProps) => {
  const { mutate } = useConnect();
  const { isConnected, isConnecting } = useConnection();
  const handleconnect = () => {
    mutate({ connector: config.connectors[0] });
  };
  useEffect(() => {
    if (isConnected) {
      onconnect?.(); // ✅ 渲染完成后通知父组件
    }
  }, [isConnected, onconnect]);
  return (
    <Button disabled={isConnecting} onClick={handleconnect}>
      connect
    </Button>
  );
};

export default Connectcompoent;
