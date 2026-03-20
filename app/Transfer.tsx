"use client";
import { AlertDialog, Button, Flex, Text, TextField } from "@radix-ui/themes";
import { useCallback, useState } from "react";
import { parseEther } from "viem";
import {
  useConnection,
  useSendTransaction,
  useWaitForTransactionReceipt,
} from "wagmi";
import Connectcompoent from "./compoent/Connectcompoent";

const Transfer = () => {
  const { mutate, isPending, data: hash } = useSendTransaction();
  const [openDialog, setOpenDialog] = useState(false);
  const { isConnected } = useConnection();
  const [to, setto] = useState("");
  const { isSuccess: receiptsuccess } = useWaitForTransactionReceipt({
    hash: hash,
  });
  const [amount, setamount] = useState("");
  const handlesend = () => {
    if (!isConnected) {
      setOpenDialog(true); // 钱包没连，弹窗
      return;
    }
    mutate({
      to: to as `0x${string}`,
      value: parseEther(amount),
    });
  };
  const handleConnected = useCallback(() => {
    setOpenDialog(false);
  }, []);

  return (
    <>
      <Flex direction="column" gap="4" className="w-full max-w-140">
        <Text size={"5"} weight="bold" align={"center"}>
          transfer
        </Text>
        <TextField.Root
          size={"3"}
          placeholder="account to..."
          value={to}
          onChange={(e) => setto(e.target.value)}
        />
        <TextField.Root
          type="text"
          size={"3"}
          placeholder="amount"
          value={amount}
          onChange={(e) => setamount(e.target.value)}
        />
        <Flex justify="center">
          <Button
            size="3"
            className="w-64!"
            onClick={handlesend}
            disabled={isPending}
          >
            {isPending ? "sending" : "send"}
          </Button>
        </Flex>
        {hash && !receiptsuccess && (
          <Text size="2" color="blue">
            等待交易确认 ⏳
          </Text>
        )}

        {receiptsuccess && (
          <Text size="2" color="green">
            交易已确认 ✅ 您的交易 hash: {hash}
          </Text>
        )}
      </Flex>
      <AlertDialog.Root open={openDialog} onOpenChange={setOpenDialog}>
        <AlertDialog.Content>
          <AlertDialog.Title className="text-lg font-bold">
            提示
          </AlertDialog.Title>
          <AlertDialog.Description className="mt-2">
            请先连接钱包
          </AlertDialog.Description>

          <Flex justify="between" gap="2" className="mt-4">
            <AlertDialog.Cancel>
              <Button variant="soft" color="gray">
                关闭
              </Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action>
              <Connectcompoent onconnect={handleConnected} />
            </AlertDialog.Action>
          </Flex>
        </AlertDialog.Content>
      </AlertDialog.Root>
    </>
  );
};

export default Transfer;
