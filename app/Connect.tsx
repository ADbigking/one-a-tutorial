"use client";
import { Button, Card, Flex, Text } from "@radix-ui/themes";
import { useBalance, useConnect, useConnection, useDisconnect } from "wagmi";
import { config } from "./providers";
import { formatUnits } from "viem";

const Connect = () => {
  const { mutate } = useConnect();
  const { mutate: disconnect } = useDisconnect();
  const { isConnected, isConnecting, address } = useConnection();
  const { data, isError, isLoading } = useBalance({
    address,
    query: {
      enabled: isConnected,
    },
  });
  return (
    <Flex gap="5" align={"center"}>
      <Button
        disabled={isConnecting}
        color={isConnected ? "red" : "blue"}
        onClick={() => {
          if (isConnected) {
            disconnect();
          } else {
            mutate({ connector: config.connectors[0] });
          }
        }}
      >
        {isConnected ? "disconnect" : "connect"}
      </Button>
      {isConnected && (
        <Card>
          <Text size="4" weight={"bold"} color="gray">
            {address}
          </Text>
        </Card>
      )}
      {isConnected && (
        <Card>
          <Text size={"3"} color="gray">
            {isError && "Error"}
            {isLoading && "isloading"}
            {data &&
              `Balance: ${formatUnits(data.value, data.decimals)}${
                data.symbol
              }`}
          </Text>
        </Card>
      )}
    </Flex>
  );
};

export default Connect;
