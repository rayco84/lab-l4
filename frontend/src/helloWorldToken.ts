import { WERR_REVIEW_ACTIONS, WalletClient } from '@bsv/sdk' // Add WalletClient import
import { createToken, queryTokens } from 'hello-tokens'

const walletClient = new WalletClient('json-api', 'localhost') // Add initialization

/**
 * Creates a "Hello World" token using the helper from hello-tokens.
 *
 * @param message The message to embed in the token (e.g., "Hello Blockchain!")
 * @throws {Error} If token creation or submission fails
 */
export async function createAndSubmitToken(message: string): Promise<void> {
  console.log('[createAndSubmitToken] Creating token with message:', message)

  // TODO: Implement the logic to create and submit a token with the following requirements:
  // - Use the createToken function from hello-tokens to create a token with the provided message
  // - Ensure the function awaits the token creation to handle asynchronous behavior
  // - Catch any errors and log them appropriately:
  //   - If the error is an instance of WERR_REVIEW_ACTIONS, log the error with its properties (code, message, reviewActionResults, sendWithResults, txid, tx, noSendChange)
  //   - If the error is a standard Error, log its message, name, stack, and the error object
  //   - For unknown errors, log the error as-is
  // - If an error occurs, throw it to be handled by the calling function
  try {
        await createToken(message)
        
    } catch (error: unknown) {
        if (error instanceof WERR_REVIEW_ACTIONS) {
            console.error('[createAndSubmitToken] WERR_REVIEW_ACTIONS error:', {
                code: error.code,
                message: error.message,
                reviewActionResults: error.reviewActionResults,
                sendWithResults: error.sendWithResults,
                txid: error.txid,
                tx: error.tx,
                noSendChange: error.noSendChange
            })
        } else if (error instanceof Error) {
            console.error('[createAndSubmitToken] Standard error:', {
                message: error.message,
                name: error.name,
                stack: error.stack,
                error: error
            })
        } else {
            console.error('[createAndSubmitToken] Unknown error:', error)
        }
        
        throw error
    }
}

/**
 * Queries the overlay for Hello World tokens containing the given message.
 *
 * @param originalMessage The message originally embedded (used as the query string)
 * @returns {Promise<string>} The first matching Hello World message if found
 * @throws {Error} If no tokens are found
 */
export async function queryToken(originalMessage: string): Promise<string> {
  console.log('[queryToken] Querying tokens with message:', originalMessage)

  // TODO: Implement the logic to query tokens with the following requirements:
  // - Use the queryTokens function from hello-tokens with a limit of 10 and the originalMessage as the message parameter
  // - Log the query results to the console
  // - If no results are found, log an error message and throw an Error with the message "No Hello World tokens found"
  // - Otherwise, log the first matched message and return it
   const results = await queryTokens({
    limit: 10,
    message: originalMessage
  })
  
  console.log('[queryToken] Query results:', results)
  
  if (!results || results.length === 0) {
    console.error('[queryToken] No tokens found for message:', originalMessage)
    throw new Error('No Hello World tokens found')
  }
  
  const firstMessage = results[0].message
  console.log('[queryToken] First matched message:', firstMessage)
  
  return firstMessage
}