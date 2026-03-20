import { Box, Flex } from "@radix-ui/themes";
import Connect from "./Connect";
import Transfer from "./Transfer";
import NewswitchChain from "./NewSwitchchain";

export default function Home() {
  return (
    <>
      <Flex className="mt-6 px-4 w-full" justify={"between"}>
        <Connect />
        <NewswitchChain />
      </Flex>
      <Flex justify="center" className="mt-16">
        <Transfer />
      </Flex>
      {/* <ConnectWalletButton />
      <DisconnectWallet />
      <SwitchChainPage /> */}
    </>
  );
}
