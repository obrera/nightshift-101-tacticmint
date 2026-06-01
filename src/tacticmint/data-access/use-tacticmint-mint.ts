import { getCreateV1Instruction } from '@obrera/mpl-core-kit-lib/generated'
import {
  address,
  appendTransactionMessageInstruction,
  assertIsTransactionMessageWithSingleSendingSigner,
  compileTransactionMessage,
  createTransactionMessage,
  generateKeyPairSigner,
  getBase58Decoder,
  getBase64Decoder,
  getCompiledTransactionMessageEncoder,
  pipe,
  setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash,
  signAndSendTransactionMessageWithSigners,
  type TransactionMessageBytesBase64,
} from '@solana/kit'
import { useMutation } from '@tanstack/react-query'
import { type UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'

import type { SolanaClient } from '@/solana/data-access/solana-client'

export interface TacticMintMintInput {
  artUrl: string
  code: string
  metadataUrl: string
  name: string
}

export interface TacticMintMintReceipt {
  assetAddress: string
  signature: string
}

export function useTacticMintMint({ account, client }: { account: UiWalletAccount; client: SolanaClient }) {
  const transactionSigner = useWalletUiSigner({ account })

  const mutation = useMutation({
    mutationFn: async (input: TacticMintMintInput) => {
      const asset = await generateKeyPairSigner()
      const { value: latestBlockhash } = await client.rpc.getLatestBlockhash({ commitment: 'confirmed' }).send()
      const transactionMessage = pipe(
        createTransactionMessage({ version: 0 }),
        (message) => setTransactionMessageFeePayerSigner(transactionSigner, message),
        (message) => setTransactionMessageLifetimeUsingBlockhash(latestBlockhash, message),
        (message) =>
          appendTransactionMessageInstruction(
            getCreateV1Instruction({
              asset,
              authority: transactionSigner,
              name: input.name,
              owner: address(account.address),
              payer: transactionSigner,
              updateAuthority: transactionSigner.address,
              uri: input.metadataUrl,
            }),
            message,
          ),
      )

      assertIsTransactionMessageWithSingleSendingSigner(transactionMessage)

      const encodedMessage = getCompiledTransactionMessageEncoder().encode(
        compileTransactionMessage(transactionMessage),
      )
      const [{ value: balance }, { value: fee }] = await Promise.all([
        client.rpc.getBalance(transactionSigner.address, { commitment: 'confirmed' }).send(),
        client.rpc
          .getFeeForMessage(getBase64Decoder().decode(encodedMessage) as TransactionMessageBytesBase64, {
            commitment: 'confirmed',
          })
          .send(),
      ])

      if (fee === null) {
        throw new Error('Unable to estimate the MPL Core mint fee. Refresh and try again.')
      }

      if (balance < fee) {
        throw new Error('Connected wallet needs devnet SOL for rent and transaction fees.')
      }

      const signatureBytes = await signAndSendTransactionMessageWithSigners(transactionMessage)

      return {
        assetAddress: asset.address,
        signature: getBase58Decoder().decode(signatureBytes),
      } satisfies TacticMintMintReceipt
    },
  })

  return {
    isMinting: mutation.isPending,
    mint: mutation.mutateAsync,
  }
}
