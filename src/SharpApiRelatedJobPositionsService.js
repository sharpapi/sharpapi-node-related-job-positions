const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

/**
 * Service for finding related job positions using SharpAPI.com
 */
class SharpApiRelatedJobPositionsService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiRelatedJobPositionsService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Generates a list of related job positions with their weights as float value (1.0-10.0)
   * where 10 equals 100%, the highest relevance score.
   *
   * @param {string} jobPositionName
   * @param {string|null} language
   * @param {number|null} maxQuantity
   * @returns {Promise<string>} - The status URL.
   */
  async relatedJobPositions(jobPositionName, language = null, maxQuantity = null) {
    const data = { content: jobPositionName };
    if (language) data.language = language;
    if (maxQuantity) data.max_quantity = maxQuantity;

    const response = await this.makeRequest('POST', '/hr/related_job_positions', data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiRelatedJobPositionsService };