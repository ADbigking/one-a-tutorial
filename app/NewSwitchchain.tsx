"use client";
import { Flex, Select, Text } from "@radix-ui/themes";
import { useChainId, useChains, useConnection, useSwitchChain } from "wagmi";

const NewswitchChain = () => {
  const { isConnected } = useConnection();
  const { mutate: SwitchChain } = useSwitchChain();
  const chain = useChainId();
  const chains = useChains();
  return (
    <Flex gap={"3"} align={"center"}>
      {isConnected && (
        <>
          {" "}
          <Text weight={"bold"}>当前链接:</Text>
          <Select.Root
            value={chain?.toString()}
            onValueChange={(value) => SwitchChain({ chainId: Number(value) })}
          >
            <Select.Trigger />
            <Select.Content>
              {chains.map((c) => (
                <Select.Item
                  key={c.id}
                  value={c.id.toString()}
                  disabled={c.id === chain}
                >
                  {c.name}
                </Select.Item>
              ))}
            </Select.Content>
          </Select.Root>
        </>
      )}
    </Flex>
  );
};

export default NewswitchChain;
