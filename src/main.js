import * as core from '@actions/core'
import axios from 'axios'

/**
 * The main function for the action.
 *
 * @returns {Promise<void>} Resolves when the action is complete.
 */
export async function run() {
  try {
    const publyUrl = core.getInput('publy-url', { required: true })
    const pub = core.getInput('pub', { required: true })
    const apiToken = core.getInput('api-token', { required: true })
    core.info(`Triggering publish at "${publyUrl}" for pub "${pub}"`)

    axios.defaults.headers.common['Authorization'] = `Bearer ${apiToken}`
    const response = await axios.get(`${publyUrl}/api/v1/publish?pub=${pub}`)
    core.info(`Publy response status: ${response.status}`)
    core.info(`Publy response data: ${JSON.stringify(response.data)}`)
    if (response.status !== 200) {
      throw new Error(
        `Failed to trigger publish: ${response.status} ${JSON.stringify(
          response.data
        )}`
      )
    }
    // Set outputs for other workflow steps to use
  } catch (error) {
    // Fail the workflow run if an error occurs
    if (error instanceof Error) core.setFailed(error.message)
  }
}
